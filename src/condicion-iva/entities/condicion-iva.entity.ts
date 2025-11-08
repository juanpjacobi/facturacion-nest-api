import { PercentColumn } from '../../common/decorators/percent.decorator';
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity({ name: 'condicion_iva' })
export class CondicionIva {
  @PrimaryGeneratedColumn({ name: 'id_condicion_iva' })
  id_condicion_iva: number;

  @Column('varchar', { name: 'nombre_condicion_iva', length: 50 })
  nombre_condicion_iva: string;

  @PercentColumn('porcentaje_iva', 5, 2, { default: 0 })
  porcentaje_iva: number;

  @Column('boolean', { name: 'discrimina_iva', default: false })
  discrimina_iva: boolean;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz', default: () => 'now()' })
  created_at: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz', default: () => 'now()' })
  updated_at: Date;
}
