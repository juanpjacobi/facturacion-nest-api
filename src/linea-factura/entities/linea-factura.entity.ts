// src/linea-factura/entities/linea-factura.entity.ts
import { MoneyColumn } from 'src/common/decorators/decimal.decorator';
import { Factura } from 'src/factura/entities/factura.entity';
import {
  Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn,
} from 'typeorm';


@Entity({ name: 'lineas_factura' })
export class LineaFactura {
  @PrimaryGeneratedColumn({ name: 'id_factura_linea' })
  id_factura_linea: number;

  @Column('int', { name: 'id_factura' })
  id_factura: number;

  @ManyToOne(() => Factura, (f) => f.lineas, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_factura', referencedColumnName: 'id_factura' })
  factura: Factura;

  @Column('int', { name: 'id_concepto', nullable: true })
  id_concepto: number | null;

  @Column('varchar', { name: 'concepto_nombre', length: 120 })
  concepto_nombre: string;

  @Column('text', { name: 'descripcion', nullable: true })
  descripcion: string | null;

  @MoneyColumn('precio_unitario', 12, 2)
  precio_unitario: number;

  @MoneyColumn('cantidad', 12, 2, { default: 1 })
  cantidad: number;

  @MoneyColumn('subtotal', 12, 2)
  subtotal: number;
}
