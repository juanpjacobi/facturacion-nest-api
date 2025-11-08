import { Module } from '@nestjs/common';
import { ObjetivoService } from './objetivo.service';
import { ObjetivoController } from './objetivo.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DireccionModule } from 'src/direccion/direccion.module';
import { Objetivo } from './entities/objetivo.entity';
import { Cliente } from 'src/cliente/entities/cliente.entity';
import { Direccion } from 'src/direccion/entities/direccion.entity';

@Module({
  controllers: [ObjetivoController],
  providers: [ObjetivoService],
  imports: [
    TypeOrmModule.forFeature([Objetivo, Cliente, Direccion]),
    DireccionModule,
  ],
  exports: [ObjetivoService],
})
export class ObjetivoModule {}
