import { Module } from '@nestjs/common';
import { CondicionIvaService } from './condicion-iva.service';
import { CondicionIvaController } from './condicion-iva.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CondicionIva } from './entities/condicion-iva.entity';

@Module({
  controllers: [CondicionIvaController],
  providers: [CondicionIvaService],
  imports: [TypeOrmModule.forFeature([CondicionIva])],
  exports: [CondicionIvaService],
})
export class CondicionIvaModule {}
