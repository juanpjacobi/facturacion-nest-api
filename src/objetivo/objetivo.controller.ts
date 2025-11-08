import { Controller, Get, Post, Body, Patch, Param, Delete, Put, Query } from '@nestjs/common';
import { ObjetivoService } from './objetivo.service';
import { CreateObjetivoDto } from './dto/create-objetivo.dto';
import { UpdateObjetivoDto } from './dto/update-objetivo.dto';
import { IdParamDto } from 'src/common/dtos/id-param.dto';

@Controller('objetivo')
export class ObjetivoController {
  constructor(private readonly objetivoService: ObjetivoService) {}

  @Post()
  create(@Body() dto: CreateObjetivoDto) {
    return this.objetivoService.create(dto);
  }

  @Get()
  findAll(@Query('inactivos') inactivos?: string) {
    const includeInactivos = inactivos === 'true';
    return this.objetivoService.findAll(includeInactivos);
  }

  @Get(':id')
  findOne(@Param() { id }: IdParamDto) {
    return this.objetivoService.findOne(id);
  }

  @Patch(':id')
  update(@Param() { id }: IdParamDto, @Body() dto: UpdateObjetivoDto) {
    return this.objetivoService.update(id, dto);
  }

  @Put(':id/desactivar')
  desactivar(@Param() { id }: IdParamDto) {
    return this.objetivoService.softRemove(id);
  }

  @Delete(':id')
  remove(@Param() { id }: IdParamDto) {
    return this.objetivoService.remove(id);
  }
}
