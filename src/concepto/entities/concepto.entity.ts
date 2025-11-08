import { MoneyColumn } from '../../common/decorators/decimal.decorator';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'conceptos' })
export class Concepto {
  @PrimaryGeneratedColumn({ name: 'id_concepto' })
  id_concepto: number;

  @Column('varchar', { name: 'nombre_concepto', length: 80 })
  nombre_concepto: string;

  @Column('varchar', { name: 'descripcion', length: 255, nullable: true })
  descripcion: string | null;

  @MoneyColumn('precio_unitario_default', 12, 2, { nullable: true })
  precio_unitario_default: number | null;

  @Column('smallint', { name: 'signo', default: 1 })
  signo: number;

  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamptz',
    default: () => 'now()',
  })
  created_at: Date;

  @UpdateDateColumn({
    name: 'updated_at',
    type: 'timestamptz',
    default: () => 'now()',
  })
  updated_at: Date;
}
