// src/factura/entities/factura.entity.ts
import { PercentColumn } from 'src/common/decorators/percent.decorator';
import { LineaFactura } from '../../linea-factura/entities/linea-factura.entity';
import {
  Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn,
} from 'typeorm';
import { MoneyColumn } from 'src/common/decorators/decimal.decorator';


export type EstadoFactura = 'emitida' | 'anulada';

@Entity({ name: 'facturas' })
export class Factura {
  @PrimaryGeneratedColumn({ name: 'id_factura' })
  id_factura: number;

  @Column('varchar', { name: 'numero_factura', length: 30, nullable: true, unique: true })
  numero_factura: string | null;

  @Column('int', { name: 'id_cliente' })
  id_cliente: number;

  @Column('int', { name: 'id_objetivo', nullable: true })
  id_objetivo: number | null;

  @Column('varchar', { name: 'cliente_razon_social', length: 120 })
  cliente_razon_social: string;

  @Column('varchar', { name: 'cliente_identificador_fiscal', length: 20 })
  cliente_identificador_fiscal: string;

  @Column('varchar', { name: 'cliente_condicion_iva_nombre', length: 80 })
  cliente_condicion_iva_nombre: string;

  @Column('varchar', { name: 'cliente_direccion_texto', length: 240, nullable: true })
  cliente_direccion_texto: string | null;

  @Column('boolean', { name: 'discrimina_iva', default: true })
  discrimina_iva: boolean;

  @PercentColumn('porcentaje_iva', 5, 2, { default: 21 })
  porcentaje_iva: number;

  @Column('varchar', { name: 'objetivo_nombre', length: 120, nullable: true })
  objetivo_nombre: string | null;

  @Column('varchar', { name: 'objetivo_direccion_texto', length: 240, nullable: true })
  objetivo_direccion_texto: string | null;

  @MoneyColumn('total_neto', 12, 2)
  total_neto: number;

  @MoneyColumn('total_iva', 12, 2)
  total_iva: number;

  @MoneyColumn('total', 12, 2)
  total: number;

  @Column('varchar', { name: 'estado', length: 12, default: 'emitida' })
  estado: EstadoFactura;

  @Column('text', { name: 'observaciones', nullable: true })
  observaciones: string | null;

  @Column('date', { name: 'fecha_comprobante', default: () => 'CURRENT_DATE' })
  fecha_comprobante: string;

  @OneToMany(() => LineaFactura, (l) => l.factura, { cascade: true })
  lineas: LineaFactura[];

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz', default: () => 'now()' })
  created_at: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz', default: () => 'now()' })
  updated_at: Date;
}
