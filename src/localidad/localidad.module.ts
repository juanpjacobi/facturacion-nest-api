import { Module } from '@nestjs/common';
import { LocalidadService } from './localidad.service';
import { LocalidadController } from './localidad.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Localidad } from './entities/localidad.entity';
import { Provincia } from 'src/provincia/entities/provincia.entity';


@Module({
  controllers: [LocalidadController],
  providers: [LocalidadService],
  imports: [TypeOrmModule.forFeature([Localidad, Provincia])],
})
export class LocalidadModule {}
