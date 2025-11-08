import { Module } from '@nestjs/common';
import { FacturaService } from './factura.service';
import { FacturaController } from './factura.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Factura } from './entities/factura.entity';
import { LineaFactura } from '../linea-factura/entities/linea-factura.entity';
import { Objetivo } from '../objetivo/entities/objetivo.entity';
import { Concepto } from '../concepto/entities/concepto.entity';
import { Cliente } from '../cliente/entities/cliente.entity';
import { Direccion } from '../direccion/entities/direccion.entity';
import { LineaFacturaModule } from '../linea-factura/linea-factura.module';

@Module({
  controllers: [FacturaController],
  providers: [FacturaService],
  imports: [
    TypeOrmModule.forFeature([
      Factura,
      LineaFactura,
      Cliente,
      Objetivo,
      Concepto,
      Direccion,
      LineaFactura
    ]),
    LineaFacturaModule
  ],
  exports: [FacturaService],
})
export class FacturaModule {}
