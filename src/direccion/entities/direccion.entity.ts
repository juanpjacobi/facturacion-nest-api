
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Localidad } from '../../localidad/entities/localidad.entity';
import { Cliente } from '../../cliente/entities/cliente.entity';
import { Objetivo } from '../../objetivo/entities/objetivo.entity';


@Entity({ name: 'direcciones' })
export class Direccion {
  @PrimaryGeneratedColumn({ name: 'id_direccion' })
  id_direccion: number;

  @Column('varchar', { name: 'calle', length: 30, nullable: true })
  calle: string | null;

  @Column('varchar', { name: 'numeracion', length: 30, nullable: true })
  numeracion: string | null;

  @Column('varchar', { name: 'barrio', length: 30, nullable: true })
  barrio: string | null;

  @Column('varchar', { name: 'piso', length: 10, nullable: true })
  piso: string | null;

  @Column('varchar', { name: 'departamento', length: 10, nullable: true })
  departamento: string | null;

  @Column('int', { name: 'id_localidad' })
  id_localidad: number;

  @ManyToOne(() => Localidad, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'id_localidad', referencedColumnName: 'id_localidad' })
  localidad: Localidad;


  @OneToOne(() => Cliente, (c) => c.direccion, { onDelete: 'CASCADE', nullable: true })
  @JoinColumn({ name: 'cliente_id', referencedColumnName: 'id_cliente' })
  cliente?: Cliente | null;


  @OneToOne(() => Objetivo, (o) => o.direccion, { onDelete: 'CASCADE', nullable: true })
  @JoinColumn({ name: 'objetivo_id', referencedColumnName: 'id_objetivo' })
  objetivo?: Objetivo | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz', default: () => 'now()' })
  created_at: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz', default: () => 'now()' })
  updated_at: Date;
}
