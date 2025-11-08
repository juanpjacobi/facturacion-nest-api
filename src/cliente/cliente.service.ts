import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, QueryFailedError, Repository } from 'typeorm';
import { Cliente } from './entities/cliente.entity';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import { CondicionIva } from 'src/condicion-iva/entities/condicion-iva.entity';
import { DireccionService } from 'src/direccion/direccion.service';
import { runInTransaction } from 'src/common/utils/tx.util';
import { Direccion } from 'src/direccion/entities/direccion.entity';

@Injectable()
export class ClienteService {
  constructor(
    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,
    private readonly direccionService: DireccionService,
    private readonly dataSource: DataSource,
  ) {}

async create(createClienteDto: CreateClienteDto) {
  return runInTransaction(this.dataSource, async (manager) => {
    const cond = await manager.getRepository(CondicionIva).findOne({
      where: { id_condicion_iva: createClienteDto.id_condicion_iva },
    });
    if (!cond) throw new BadRequestException('La condición de IVA no existe');

    const { direccion: _omit, ...rest } = createClienteDto;
    const cliRepo = manager.getRepository(Cliente);


    let savedCliente: Cliente;
    try {
      savedCliente = await cliRepo.save(cliRepo.create(rest));
    } catch (e) {
      if (e instanceof QueryFailedError && (e as any).code === '23505') {
        const detail: string | undefined = (e as any).detail;
        const m = detail?.match(/Key \((.+?)\)=\((.+?)\) already exists\./i);
        if (m) {
          const [, campo, valor] = m;
          if (campo === 'identificador_fiscal') {
            throw new BadRequestException(
              `Ya existe un cliente con el identificador fiscal "${valor}".`,
            );
          }
          throw new BadRequestException(
            `El valor "${valor}" ya existe para el campo "${campo}".`,
          );
        }
        throw new BadRequestException('Datos duplicados (violación de unicidad).');
      }
      throw e;
    }

    await this.direccionService.create(createClienteDto.direccion, manager, {
      clienteId: savedCliente.id_cliente,
    });

    return cliRepo.findOne({
      where: { id_cliente: savedCliente.id_cliente },
      relations: { condicion_iva: true, direccion: true },
    });
  });
}


findAll(includeInactivos = false) {
  const where = includeInactivos ? {} : { activo: true };

  return this.clienteRepository.find({
    where,
    order: { id_cliente: 'ASC' },
    relations: { condicion_iva: true, direccion: true },
  });
}

  async findOne(id: number) {
    const cliente = await this.clienteRepository.findOne({
      where: { id_cliente: id },
      relations: { condicion_iva: true, direccion: true },
    });
    if (!cliente) throw new NotFoundException('Cliente no encontrado');
    return cliente;
  }

  async update(id: number, updateClienteDto: UpdateClienteDto) {
    return runInTransaction(this.dataSource, async (manager) => {
      const repo = manager.getRepository(Cliente);
      const cliente = await repo.findOne({ where: { id_cliente: id } });
      if (!cliente) throw new NotFoundException('Cliente no encontrado');

      if (updateClienteDto.id_condicion_iva) {
        const cond = await manager.getRepository(CondicionIva).findOne({
          where: { id_condicion_iva: updateClienteDto.id_condicion_iva },
        });
        if (!cond)
          throw new BadRequestException('La condición de IVA no existe');
      }

      if (updateClienteDto.direccion) {
        const dirRepo = manager.getRepository(Direccion);
        const direccion = await dirRepo.findOne({
          where: { cliente: { id_cliente: id } },
          select: { id_direccion: true },
        });
        if (!direccion) {
          throw new BadRequestException(
            'El cliente no tiene dirección asociada',
          );
        }
        await this.direccionService.update(
          direccion.id_direccion,
          updateClienteDto.direccion,
          manager,
        );
      }

      Object.assign(cliente, { ...updateClienteDto, direccion: undefined });

      try {
        return await repo.save(cliente);
      } catch (e: any) {
        if (e?.code === '23505') {
          throw new BadRequestException('El identificador fiscal ya existe');
        }
        throw new BadRequestException('No se pudo actualizar el cliente');
      }
    });
  }

  async remove(id: number) {
    const cliente = await this.clienteRepository.findOne({
      where: { id_cliente: id },
    });
    if (!cliente) throw new NotFoundException('Cliente no encontrado');
    await this.clienteRepository.remove(cliente);
    return { deleted: true };
  }
  async softRemove(id: number) {
    const cliente = await this.clienteRepository.findOne({
      where: { id_cliente: id },
    });
    if (!cliente) throw new NotFoundException('Cliente no encontrado');

    cliente.activo = !cliente.activo;
    await this.clienteRepository.save(cliente);
    return { message: 'Estado de cliente actualizado' };
  }
}
