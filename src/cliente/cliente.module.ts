import { Module } from '@nestjs/common';
import { ClienteService } from './cliente.service';
import { ClienteController } from './cliente.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cliente } from './entities/cliente.entity';
import { CondicionIva } from 'src/condicion-iva/entities/condicion-iva.entity';
import { Direccion } from 'src/direccion/entities/direccion.entity';
import { DireccionModule } from 'src/direccion/direccion.module';

@Module({
  controllers: [ClienteController],
  providers: [ClienteService],
  imports: [
    TypeOrmModule.forFeature([Cliente, CondicionIva, Direccion]),
    DireccionModule,
  ],
  exports: [ClienteService],
})
export class ClienteModule {}
