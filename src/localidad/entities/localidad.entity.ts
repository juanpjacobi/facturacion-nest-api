import { Provincia } from '../../provincia/entities/provincia.entity';
import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  Index,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'localidades' })
@Index('uq_localidades_nombre_x_provincia', ['nombre_localidad', 'provincia'], {
  unique: true,
})
export class Localidad {
  @PrimaryGeneratedColumn({ name: 'id_localidad' })
  id_localidad: number;

  @Column('varchar', { name: 'nombre_localidad', length: 50 })
  nombre_localidad: string;

  @Column('int', { name: 'id_provincia' })
  id_provincia: number;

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

  @ManyToOne(() => Provincia, (prov) => prov.localidades, {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'id_provincia', referencedColumnName: 'id_provincia' })
  provincia: Provincia;
}
