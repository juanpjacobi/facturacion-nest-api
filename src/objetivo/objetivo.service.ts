import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Objetivo } from './entities/objetivo.entity';
import { CreateObjetivoDto } from './dto/create-objetivo.dto';
import { UpdateObjetivoDto } from './dto/update-objetivo.dto';
import { Cliente } from 'src/cliente/entities/cliente.entity';
import { DireccionService } from 'src/direccion/direccion.service';
import { Direccion } from 'src/direccion/entities/direccion.entity';
import { runInTransaction } from 'src/common/utils/tx.util';

@Injectable()
export class ObjetivoService {
  constructor(
    @InjectRepository(Objetivo)
    private readonly objetivoRepository: Repository<Objetivo>,
    private readonly direccionService: DireccionService,
    private readonly dataSource: DataSource,
  ) {}

  async create(dto: CreateObjetivoDto) {
    return runInTransaction(this.dataSource, async (manager) => {
      // Validar cliente
      const cli = await manager.getRepository(Cliente).findOne({ where: { id_cliente: dto.id_cliente } });
      if (!cli) throw new BadRequestException('El cliente no existe');

      // 1) Crear objetivo sin dirección
      const { direccion: _omit, ...rest } = dto;
      const objRepo = manager.getRepository(Objetivo);
      const savedObj = await objRepo.save(objRepo.create(rest));

      // 2) Crear dirección dueña con objetivo_id
      await this.direccionService.create(dto.direccion, manager, { objetivoId: savedObj.id_objetivo });

      // 3) Devolver con relaciones
      return objRepo.findOne({
        where: { id_objetivo: savedObj.id_objetivo },
        relations: { cliente: true, direccion: true },
      });
    });
  }

  findAll(includeInactivos = false) {
    const where = includeInactivos ? {} : { activo: true };
    return this.objetivoRepository.find({
      where,
      order: { id_objetivo: 'ASC' },
      relations: { cliente: true, direccion: true },
    });
  }

  async findOne(id: number) {
    const objetivo = await this.objetivoRepository.findOne({
      where: { id_objetivo: id },
      relations: { cliente: true, direccion: true },
    });
    if (!objetivo) throw new NotFoundException('Objetivo no encontrado');
    return objetivo;
  }

  async update(id: number, dto: UpdateObjetivoDto) {
    return runInTransaction(this.dataSource, async (manager) => {
      const objRepo = manager.getRepository(Objetivo);
      const objetivo = await objRepo.findOne({ where: { id_objetivo: id } });
      if (!objetivo) throw new NotFoundException('Objetivo no encontrado');

      if (dto.id_cliente) {
        const cli = await manager.getRepository(Cliente).findOne({ where: { id_cliente: dto.id_cliente } });
        if (!cli) throw new BadRequestException('El cliente no existe');
      }

      // Dirección: actualizar si viene
      if (dto.direccion) {
        const dirRepo = manager.getRepository(Direccion);
        const direccion = await dirRepo.findOne({
          where: { objetivo: { id_objetivo: id } },
          select: { id_direccion: true },
        });
        if (!direccion) {
          // No creamos en update (mismo criterio que Cliente)
          throw new BadRequestException('El objetivo no tiene dirección asociada');
        }
        await this.direccionService.update(direccion.id_direccion, dto.direccion, manager);
      }

      Object.assign(objetivo, { ...dto, direccion: undefined });
      return objRepo.save(objetivo);
    });
  }

  async softRemove(id: number) {
    const objetivo = await this.objetivoRepository.findOne({ where: { id_objetivo: id } });
    if (!objetivo) throw new NotFoundException('Objetivo no encontrado');
    if (!objetivo.activo) throw new BadRequestException('El objetivo ya está inactivo');

    objetivo.activo = false;
    await this.objetivoRepository.save(objetivo);
    return { message: 'Objetivo marcado como inactivo correctamente' };
  }

  async remove(id: number) {
    const objetivo = await this.objetivoRepository.findOne({ where: { id_objetivo: id } });
    if (!objetivo) throw new NotFoundException('Objetivo no encontrado');
    await this.objetivoRepository.remove(objetivo); // CASCADE borra su dirección
    return { deleted: true };
  }
}
