import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { ProvinciaModule } from './provincia/provincia.module';
import { LocalidadModule } from './localidad/localidad.module';
import { DireccionModule } from './direccion/direccion.module';
import { CondicionIvaModule } from './condicion-iva/condicion-iva.module';
import { ConceptoModule } from './concepto/concepto.module';
import { ClienteModule } from './cliente/cliente.module';
import { ObjetivoModule } from './objetivo/objetivo.module';
import { FacturaModule } from './factura/factura.module';
import { LineaFacturaModule } from './linea-factura/linea-factura.module';

@Module({
  imports: [
    DatabaseModule,
    ProvinciaModule,
    LocalidadModule,
    DireccionModule,
    DireccionModule,
    CondicionIvaModule,
    CondicionIvaModule,
    ConceptoModule,
    ClienteModule,
    ObjetivoModule,
    FacturaModule,
    LineaFacturaModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
