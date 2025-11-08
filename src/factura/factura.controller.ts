import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { FacturaService } from './factura.service';
import { CreateFacturaDto } from './dto/create-factura.dto';
import { UpdateFacturaDto } from './dto/update-factura.dto';
import { IdParamDto } from 'src/common/dtos/id-param.dto';

@Controller('factura')
export class FacturaController {
  constructor(private readonly facturaService: FacturaService) {}

  @Post()
  create(@Body() dto: CreateFacturaDto) {
    return this.facturaService.create(dto);
  }

  @Get()
  findAll(@Query('estado') estado?: string, @Query('id_cliente') id_cliente?: string) {
    const params: any = {};
    if (estado) params.estado = estado;         
    if (id_cliente) params.id_cliente = Number(id_cliente);
    return this.facturaService.findAll(params);
  }

  @Get(':id')
  findOne(@Param() { id }: IdParamDto) {
    return this.facturaService.findOne(id);
  }

  @Patch(':id')
  update(@Param() { id }: IdParamDto, @Body() dto: UpdateFacturaDto) {
    return this.facturaService.update(id, dto);
  }

  @Put(':id/anular')
  anular(@Param() { id }: IdParamDto) {
    return this.facturaService.anular(id);
  }

  @Delete(':id')
  remove(@Param() { id }: IdParamDto) {
    return this.facturaService.remove(id);
  }
}
