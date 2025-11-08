import { Module } from '@nestjs/common';
import { LineaFacturaService } from './linea-factura.service';
import { LineaFacturaController } from './linea-factura.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LineaFactura } from './entities/linea-factura.entity';
import { Concepto } from 'src/concepto/entities/concepto.entity';

@Module({
  controllers: [LineaFacturaController],
  providers: [LineaFacturaService],
  imports: [TypeOrmModule.forFeature([LineaFactura, Concepto])],
  exports: [LineaFacturaService],
})
export class LineaFacturaModule {}
