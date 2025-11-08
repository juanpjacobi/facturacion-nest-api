// src/linea-factura/linea-factura.service.ts
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeepPartial, EntityManager, Repository } from 'typeorm';
import { LineaFactura } from './entities/linea-factura.entity';
import { Concepto } from 'src/concepto/entities/concepto.entity';

export type LineaInput = {
  id_concepto?: number;
  concepto_nombre: string;
  descripcion?: string;
  precio_unitario: number;  
  cantidad: number;       
};

@Injectable()
export class LineaFacturaService {
  constructor(
    @InjectRepository(LineaFactura)
    private readonly lineaFacturaRepository: Repository<LineaFactura>,
    @InjectRepository(Concepto)
    private readonly conceptoRepository: Repository<Concepto>,
  ) {}

  private round2 = (n: number) => +n.toFixed(2);
  private calcSubtotal(precio: number, cantidad: number): number {
    return this.round2(precio * cantidad);
  }

  async create(dto: LineaInput) {

    let nombre = (dto.concepto_nombre ?? '').trim();
    let precio = dto.precio_unitario ?? null;

    if (dto.id_concepto) {
      const c = await this.conceptoRepository.findOne({ where: { id_concepto: dto.id_concepto } });
      if (!c) throw new BadRequestException(`Concepto ${dto.id_concepto} no existe`);
      if (!nombre) nombre = c.nombre_concepto;
      if (precio == null && c.precio_unitario_default != null) precio = c.precio_unitario_default;
    }
    if (precio == null) throw new BadRequestException('precio_unitario es requerido');

    const cantidad = dto.cantidad ?? 0;
    const subtotal = this.calcSubtotal(precio, cantidad);

    const payload: DeepPartial<LineaFactura> = {
      id_concepto: dto.id_concepto ?? null,
      concepto_nombre: nombre || 'Concepto',
      descripcion: dto.descripcion ?? null,
      precio_unitario: this.round2(precio),
      cantidad: this.round2(cantidad),
      subtotal,
    };
    const ent = this.lineaFacturaRepository.create(payload);
    return this.lineaFacturaRepository.save(ent);
  }

  async findAll() {
    return this.lineaFacturaRepository.find();
  }

  async findOne(id_factura_linea: number) {
    const lineaFactura = await this.lineaFacturaRepository.findOne({ where: { id_factura_linea } });
    if (!lineaFactura) throw new NotFoundException('Línea de factura no encontrada');
    return lineaFactura;
  }

  async update(id_factura_linea: number, dto: Partial<LineaInput>) {
    const lineaFactura = await this.findOne(id_factura_linea);


    if (dto.concepto_nombre !== undefined) lineaFactura.concepto_nombre = dto.concepto_nombre;
    if (dto.descripcion !== undefined) lineaFactura.descripcion = dto.descripcion ?? null;

    if (dto.id_concepto !== undefined) {
      lineaFactura.id_concepto = dto.id_concepto ?? null;
      if (dto.id_concepto) {
        const c = await this.conceptoRepository.findOne({ where: { id_concepto: dto.id_concepto } });
        if (!c) throw new BadRequestException(`Concepto ${dto.id_concepto} no existe`);
        if (!lineaFactura.concepto_nombre?.trim()) lineaFactura.concepto_nombre = c.nombre_concepto;

      }
    }

    let precio = dto.precio_unitario ?? lineaFactura.precio_unitario;
    let cantidad = dto.cantidad ?? lineaFactura.cantidad;


    if (dto.precio_unitario !== undefined || dto.cantidad !== undefined) {
      lineaFactura.precio_unitario = this.round2(precio);
      lineaFactura.cantidad = this.round2(cantidad);
      lineaFactura.subtotal = this.calcSubtotal(lineaFactura.precio_unitario, lineaFactura.cantidad);
    }

    return this.lineaFacturaRepository.save(lineaFactura);
  }

  async remove(id_factura_linea: number) {
    const l = await this.findOne(id_factura_linea);
    await this.lineaFacturaRepository.remove(l);
    return { deleted: true };
  }

async buildEntities(
    inputs: LineaInput[],
    facturaId?: number,
  ): Promise<LineaFactura[]> {
    if (!inputs?.length) {
      throw new BadRequestException('La factura debe tener al menos una línea');
    }

    const out: LineaFactura[] = [];
    for (const l of inputs) {

      let nombre = (l.concepto_nombre ?? '').trim();
      if (l.id_concepto) {
        const c = await this.conceptoRepository.findOne({ where: { id_concepto: l.id_concepto } });
        if (!c) throw new BadRequestException(`Concepto ${l.id_concepto} no existe`);
        if (!nombre) nombre = c.nombre_concepto;
      }


      if (l.precio_unitario === undefined || l.precio_unitario === null || Number.isNaN(Number(l.precio_unitario))) {
        throw new BadRequestException(
          `La línea "${nombre || 'sin nombre'}" debe incluir precio_unitario`,
        );
      }
      if (l.cantidad === undefined || l.cantidad === null || Number.isNaN(Number(l.cantidad))) {
        throw new BadRequestException(
          `La línea "${nombre || 'sin nombre'}" debe incluir cantidad`,
        );
      }

      const precio = this.round2(l.precio_unitario);
      const cantidad = this.round2(l.cantidad);
      const subtotal = this.calcSubtotal(precio, cantidad);

      const payload: DeepPartial<LineaFactura> = {
        id_factura: facturaId ?? undefined,
        id_concepto: l.id_concepto ?? null,
        concepto_nombre: nombre || 'Concepto',
        descripcion: l.descripcion ?? null,
        precio_unitario: precio,
        cantidad,
        subtotal,
      };

      out.push(this.lineaFacturaRepository.create(payload));
    }
    return out;
  }


 async saveForFactura(manager: EntityManager, facturaId: number, lineas: LineaFactura[]): Promise<void> {
    for (const l of lineas) {
      l.factura = { id_factura: facturaId } as any;
      l.id_factura = facturaId;
    }
    await manager.getRepository(LineaFactura).save(lineas);
  }

  calcTotales(lineas: LineaFactura[], discriminaIva: boolean, porcentajeIva: number) {
    const neto = this.round2(lineas.reduce((acc, l) => acc + (l.subtotal || 0), 0));
    const iva = discriminaIva ? this.round2(neto * (porcentajeIva / 100)) : 0;
    const total = this.round2(neto + iva);
    return { total_neto: neto, total_iva: iva, total };
  }
}
