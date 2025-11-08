import { Localidad } from '../../localidad/entities/localidad.entity';
import { Column, Entity, PrimaryGeneratedColumn, Index, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity({ name: 'provincias' })
export class Provincia {
  @PrimaryGeneratedColumn({ name: 'id_provincia' })
  id_provincia: number;

  @Index('uq_provincias_nombre', { unique: true })
  @Column('varchar', { name: 'nombre_provincia', length: 50 })
  nombre_provincia: string;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz', default: () => 'now()' })
  created_at: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz', default: () => 'now()' })
  updated_at: Date;

  @OneToMany(() => Localidad, (loc) => loc.provincia)
  localidades?: Localidad[];  
}
