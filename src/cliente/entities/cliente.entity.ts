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
import { CondicionIva } from '../../condicion-iva/entities/condicion-iva.entity';
import { Direccion } from '../../direccion/entities/direccion.entity';
import { MoneyColumn } from '../../common/decorators/decimal.decorator';

@Entity({ name: 'clientes' })
export class Cliente {
  @PrimaryGeneratedColumn({ name: 'id_cliente' })
  id_cliente: number;

  @Column('varchar', { name: 'razon_social', length: 120 })
  razon_social: string;

  @Column('varchar', { name: 'nombre_fantasia', length: 120, nullable: true })
  nombre_fantasia: string | null;

  @Column('varchar', { name: 'identificador_fiscal', length: 20, unique: true })
  identificador_fiscal: string;

  @Column('varchar', { name: 'telefono', length: 30, nullable: true })
  telefono: string | null;

  @Column('varchar', { name: 'email', length: 120, nullable: true })
  email: string | null;

  @MoneyColumn('valor_hora', 12, 2, { nullable: true })
  valor_hora: number | null;

  @Column('int', { name: 'id_condicion_iva' })
  id_condicion_iva: number;

  @ManyToOne(() => CondicionIva, { onDelete: 'RESTRICT' })
  @JoinColumn({
    name: 'id_condicion_iva',
    referencedColumnName: 'id_condicion_iva',
  })
  condicion_iva: CondicionIva;

  @OneToOne(() => Direccion, (d) => d.cliente)
  direccion?: Direccion | null;

  @Column('varchar', { name: 'ingresos_brutos', length: 30, nullable: true })
  ingresos_brutos: string | null;

  @Column('varchar', { name: 'contacto_nombre', length: 120, nullable: true })
  contacto_nombre: string | null;

  @Column('varchar', { name: 'contacto_telefono', length: 30, nullable: true })
  contacto_telefono: string | null;

  @Column('varchar', { name: 'contacto_email', length: 120, nullable: true })
  contacto_email: string | null;

  @Column('text', { name: 'observaciones', nullable: true })
  observaciones: string | null;

  @Column('boolean', { name: 'activo', default: true })
  activo: boolean;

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
