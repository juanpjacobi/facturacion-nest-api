import { Controller, Get, Post, Body, Patch, Param, Delete, Put, Query } from '@nestjs/common';
import { ClienteService } from './cliente.service';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import { IdParamDto } from 'src/common/dtos/id-param.dto';


@Controller('cliente')
export class ClienteController {
  constructor(private readonly clienteService: ClienteService) {}

  @Post()
  create(@Body() createClienteDto: CreateClienteDto) {
    return this.clienteService.create(createClienteDto);
  }

@Get()
findAll(@Query('includeInactivos') includeInactivos?: string) {
  const include = includeInactivos === 'true';
  return this.clienteService.findAll(include);
}

  @Get(':id')
  findOne(@Param() { id }: IdParamDto) {
    return this.clienteService.findOne(id);
  }

  @Patch(':id')
  update(@Param() { id }: IdParamDto, @Body() updateClienteDto: UpdateClienteDto) {
    return this.clienteService.update(id, updateClienteDto);
  }

  @Delete(':id')
  remove(@Param() { id }: IdParamDto) {
    return this.clienteService.remove(id);
  }

  @Patch(':id/toggle-activo')
  desactivar(@Param() { id }: IdParamDto) {
    return this.clienteService.softRemove(id);
  }
}
