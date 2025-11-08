// src/objetivo/entities/objetivo.entity.ts
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Cliente } from '../../cliente/entities/cliente.entity';
import { Direccion } from '../../direccion/entities/direccion.entity';
import { MoneyColumn } from '../../common/decorators/decimal.decorator';


@Entity({ name: 'objetivos' })
export class Objetivo {
  @PrimaryGeneratedColumn({ name: 'id_objetivo' })
  id_objetivo: number;

  @Column('varchar', { name: 'nombre_objetivo', length: 120 })
  nombre_objetivo: string;

  @Column('boolean', { name: 'activo', default: true })
  activo: boolean;

  @MoneyColumn('valor_hora', 12, 2, { nullable: true })
  valor_hora: number | null;

  @Column('int', { name: 'id_cliente' })
  id_cliente: number;

  @ManyToOne(() => Cliente, (c) => c.id_cliente, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_cliente', referencedColumnName: 'id_cliente' })
  cliente: Cliente;

  @OneToOne(() => Direccion, (d) => d.objetivo)
  direccion?: Direccion | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz', default: () => 'now()' })
  created_at: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz', default: () => 'now()' })
  updated_at: Date;
}
