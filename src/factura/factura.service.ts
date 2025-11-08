import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, FindOptionsWhere, Repository } from 'typeorm';
import { Factura } from './entities/factura.entity';

import { CreateFacturaDto } from './dto/create-factura.dto';
import { UpdateFacturaDto } from './dto/update-factura.dto';
import { Cliente } from 'src/cliente/entities/cliente.entity';
import { Objetivo } from 'src/objetivo/entities/objetivo.entity';
import { Direccion } from 'src/direccion/entities/direccion.entity';
import { LineaFacturaService } from 'src/linea-factura/linea-factura.service';

@Injectable()
export class FacturaService {
  constructor(
    @InjectRepository(Factura)
    private readonly facturaRepository: Repository<Factura>,

    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,
    @InjectRepository(Objetivo)
    private readonly objetivoRepository: Repository<Objetivo>,
    @InjectRepository(Direccion)
    private readonly direccionRepository: Repository<Direccion>,

    private readonly dataSource: DataSource,
    private readonly lineaService: LineaFacturaService,
  ) {}

  private buildDireccionTexto = async (
    d: Direccion | null,
  ): Promise<string | null> => {
    if (!d) return null;

    let localidadNombre: string | undefined;
    try {
      const dir = await this.direccionRepository.findOne({
        where: { id_direccion: d.id_direccion },
        relations: { localidad: true },
        select: {
          id_direccion: true,
          localidad: { nombre_localidad: true } as any,
        } as any,
      });
      localidadNombre = dir?.localidad?.nombre_localidad;
    } catch {
      /* noop */
    }

    const partes = [
      d.calle,
      d.numeracion ? `N° ${d.numeracion}` : undefined,
      d.barrio ? `(${d.barrio})` : undefined,
      localidadNombre,
    ].filter(Boolean);
    return partes.length ? partes.join(' ') : null;
  };

  private async buildClienteSnapshot(id_cliente: number) {
    const cliente = await this.clienteRepository.findOne({
      where: { id_cliente },
      relations: { condicion_iva: true, direccion: true },
    });
    if (!cliente) throw new BadRequestException('El cliente no existe');

    const dirTxt = await this.buildDireccionTexto(cliente.direccion ?? null);

    return {
      id_cliente: cliente.id_cliente,
      cliente_razon_social: cliente.razon_social,
      cliente_identificador_fiscal: cliente.identificador_fiscal,
      cliente_condicion_iva_nombre:
        cliente.condicion_iva?.nombre_condicion_iva ?? 'N/A',
      cliente_direccion_texto: dirTxt,
      discrimina_iva: !!cliente.condicion_iva?.discrimina_iva,
      porcentaje_iva: cliente.condicion_iva?.porcentaje_iva ?? 21,
      cliente_valor_hora: cliente.valor_hora ?? null,
    };
  }

  private async buildObjetivoSnapshot(id_objetivo?: number | null) {
    if (!id_objetivo) {
      return {
        id_objetivo: null,
        objetivo_nombre: null,
        objetivo_direccion_texto: null,
        objetivo_valor_hora: null,
      };
    }
    const objetivo = await this.objetivoRepository.findOne({
      where: { id_objetivo },
      relations: { direccion: true },
    });
    if (!objetivo) throw new BadRequestException('El objetivo no existe');
    const dirTxt = await this.buildDireccionTexto(objetivo.direccion ?? null);
    return {
      id_objetivo: objetivo.id_objetivo,
      objetivo_nombre: objetivo.nombre_objetivo,
      objetivo_direccion_texto: dirTxt,
      objetivo_valor_hora: objetivo.valor_hora ?? null,
    };
  }

  private async nextNumeroFactura(
    manager = this.dataSource.manager,
  ): Promise<string> {
    const raw = await manager
      .createQueryBuilder(Factura, 'f')
      .select(
        "MAX(CASE WHEN f.numero_factura ~ '^[0-9]+$' THEN CAST(f.numero_factura AS BIGINT) ELSE 0 END)",
        'max',
      )
      .getRawOne<{ max: string | null }>();
    const next = (parseInt(raw?.max ?? '0', 10) || 0) + 1;
    return String(next).padStart(8, '0');
  }

  async create(dto: CreateFacturaDto) {
    return this.dataSource.transaction(async (manager) => {
      let clienteId = dto.id_cliente;
      let objetivoId = dto.id_objetivo ?? null;

      if (objetivoId) {
        const objetivo = await this.objetivoRepository.findOne({
          where: { id_objetivo: objetivoId },
        });
        if (!objetivo) throw new BadRequestException('El objetivo no existe');

        if (clienteId && clienteId !== objetivo.id_cliente) {
          throw new BadRequestException(
            'El objetivo no pertenece al cliente indicado',
          );
        }

        clienteId = clienteId ?? objetivo.id_cliente;
      }

      if (!clienteId) {
        throw new BadRequestException(
          'Debe especificar un cliente o un objetivo con cliente asociado',
        );
      }

      const cliSnap = await this.buildClienteSnapshot(clienteId);
      const objSnap = await this.buildObjetivoSnapshot(objetivoId ?? undefined);

      const discrimina_iva: boolean =
        dto.discrimina_iva ?? cliSnap.discrimina_iva;
      const porcentaje_iva: number = Number(
        dto.porcentaje_iva ?? cliSnap.porcentaje_iva ?? 21,
      );

      const lineas = await this.lineaService.buildEntities(dto.lineas);

      const { total_neto, total_iva, total } = this.lineaService.calcTotales(
        lineas,
        discrimina_iva,
        porcentaje_iva,
      );

      const numero = await this.nextNumeroFactura(manager);

      const repoF = manager.getRepository(Factura);

      const facturaPayload: import('typeorm').DeepPartial<Factura> = {
        numero_factura: numero,
        id_cliente: cliSnap.id_cliente,
        id_objetivo: objSnap.id_objetivo,

        cliente_razon_social:
          dto.cliente_razon_social ?? cliSnap.cliente_razon_social,
        cliente_identificador_fiscal:
          dto.cliente_identificador_fiscal ??
          cliSnap.cliente_identificador_fiscal,
        cliente_condicion_iva_nombre:
          dto.cliente_condicion_iva_nombre ??
          cliSnap.cliente_condicion_iva_nombre,
        cliente_direccion_texto:
          dto.cliente_direccion_texto ?? cliSnap.cliente_direccion_texto,

        discrimina_iva,
        porcentaje_iva,

        objetivo_nombre: dto.objetivo_nombre ?? objSnap.objetivo_nombre,
        objetivo_direccion_texto:
          dto.objetivo_direccion_texto ?? objSnap.objetivo_direccion_texto,

        total_neto,
        total_iva,
        total,
        estado: 'emitida',
        observaciones: dto.observaciones ?? null,

        fecha_comprobante:
          dto.fecha_comprobante ?? new Date().toISOString().slice(0, 10),
      };

      const factura = repoF.create(facturaPayload);
      const saved = await repoF.save(factura);

      await this.lineaService.saveForFactura(manager, saved.id_factura, lineas);

      return repoF.findOne({
        where: { id_factura: saved.id_factura },
        relations: { lineas: true },
      });
    });
  }

  async findOne(id: number) {
    const f = await this.facturaRepository.findOne({
      where: { id_factura: id },
      relations: { lineas: true },
    });
    if (!f) throw new NotFoundException('Factura no encontrada');
    return f;
  }

  async findAll(params?: { estado?: string; id_cliente?: number }) {
    const where: FindOptionsWhere<Factura> = {};
    if (params?.estado) where.estado = params.estado as any;
    if (params?.id_cliente) where.id_cliente = params.id_cliente;
    return this.facturaRepository.find({
      where,
      order: { id_factura: 'ASC' },
      relations: { lineas: true },
    });
  }

  async update(id: number, dto: UpdateFacturaDto) {
    const factura = await this.facturaRepository.findOne({
      where: { id_factura: id },
    });
    if (!factura) throw new NotFoundException('Factura no encontrada');
    if (factura.estado === 'anulada') {
      throw new BadRequestException(
        'La factura está anulada; no se puede modificar',
      );
    }

    if (
      dto.id_cliente !== undefined ||
      dto.id_objetivo !== undefined ||
      dto.lineas !== undefined ||
      dto.discrimina_iva !== undefined ||
      dto.porcentaje_iva !== undefined ||
      dto.cliente_razon_social !== undefined ||
      dto.cliente_identificador_fiscal !== undefined ||
      dto.cliente_condicion_iva_nombre !== undefined ||
      dto.cliente_direccion_texto !== undefined ||
      dto.objetivo_nombre !== undefined ||
      dto.objetivo_direccion_texto !== undefined
    ) {
      throw new BadRequestException(
        'No se puede modificar una factura emitida. Anule y cree una nueva.',
      );
    }

    if (dto.observaciones !== undefined) {
      factura.observaciones = dto.observaciones ?? null;
      await this.facturaRepository.save(factura);
    }
    return this.findOne(id);
  }

  async anular(id: number) {
    const factura = await this.facturaRepository.findOne({
      where: { id_factura: id },
    });
    if (!factura) throw new NotFoundException('Factura no encontrada');
    if (factura.estado === 'anulada') {
      throw new BadRequestException('La factura ya está anulada');
    }
    factura.estado = 'anulada';
    await this.facturaRepository.save(factura);
    return { message: 'Factura anulada' };
  }

  async remove(id: number) {
    const factura = await this.facturaRepository.findOne({
      where: { id_factura: id },
    });
    if (!factura) throw new NotFoundException('Factura no encontrada');
    await this.facturaRepository.remove(factura);
    return { deleted: true };
  }
}
