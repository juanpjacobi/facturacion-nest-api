import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateDireccionDto } from './dto/create-direccion.dto';
import { UpdateDireccionDto } from './dto/update-direccion.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Direccion } from './entities/direccion.entity';
import { Localidad } from 'src/localidad/entities/localidad.entity';
import { EntityManager, Repository } from 'typeorm';

@Injectable()
export class DireccionService {
  constructor(
    @InjectRepository(Direccion)
    private readonly direccionRepository: Repository<Direccion>,
    @InjectRepository(Localidad)
    private readonly localidadRepository: Repository<Localidad>,
  ) {}

async create(dto: CreateDireccionDto, manager?: EntityManager, owner?: { clienteId?: number; objetivoId?: number }) {
  const dirRepo = manager ? manager.getRepository(Direccion) : this.direccionRepository;
  const locRepo = manager ? manager.getRepository(Localidad) : this.localidadRepository;

  const localidad = await locRepo.findOne({ where: { id_localidad: dto.id_localidad } });
  if (!localidad) throw new BadRequestException('La localidad referenciada no existe');

  const direccion = dirRepo.create(dto);

  if (owner?.clienteId) {
    (direccion as any).cliente = { id_cliente: owner.clienteId } as any;
  }
  if (owner?.objetivoId) {
    (direccion as any).objetivo = { id_objetivo: owner.objetivoId } as any;
  }

  return dirRepo.save(direccion);
}


  findAll() {
    return `This action returns all direccion`;
  }

  findOne(id: number) {
    return `This action returns a #${id} direccion`;
  }

  async update(id: number, dto: UpdateDireccionDto, manager?: EntityManager) {
    const dirRepo = manager ? manager.getRepository(Direccion) : this.direccionRepository;
    const locRepo = manager ? manager.getRepository(Localidad) : this.localidadRepository;

    const direccion = await dirRepo.findOne({ where: { id_direccion: id } });
    if (!direccion) throw new NotFoundException('Dirección no encontrada');

    if (dto.id_localidad) {
      const localidad = await locRepo.findOne({ where: { id_localidad: dto.id_localidad } });
      if (!localidad) throw new BadRequestException('La localidad referenciada no existe');
    }

    Object.assign(direccion, dto);
    return dirRepo.save(direccion);
  }

  remove(id: number) {
    return `This action removes a #${id} direccion`;
  }
}
