import { Module } from '@nestjs/common';
import { DireccionService } from './direccion.service';
import { DireccionController } from './direccion.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Direccion } from './entities/direccion.entity';
import { Localidad } from 'src/localidad/entities/localidad.entity';

@Module({
  controllers: [DireccionController],
  providers: [DireccionService],
  imports: [TypeOrmModule.forFeature([Direccion, Localidad])],
  exports: [DireccionService],
})
export class DireccionModule {}
