import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CondicionIvaService } from './condicion-iva.service';
import { CreateCondicionIvaDto } from './dto/create-condicion-iva.dto';
import { UpdateCondicionIvaDto } from './dto/update-condicion-iva.dto';
import { IdParamDto } from 'src/common/dtos/id-param.dto';


@Controller('condicion-iva')
export class CondicionIvaController {
  constructor(private readonly condicionIvaService: CondicionIvaService) {}

  @Post()
  create(@Body() createCondicionIvaDto: CreateCondicionIvaDto) {
    return this.condicionIvaService.create(createCondicionIvaDto);
  }

  @Get()
  findAll() {
    return this.condicionIvaService.findAll();
  }

  @Get(':id')
  findOne(@Param() { id }: IdParamDto) {
    return this.condicionIvaService.findOne(id);
  }

  @Patch(':id')
  update(@Param() { id }: IdParamDto, @Body() updateCondicionIvaDto: UpdateCondicionIvaDto) {
    return this.condicionIvaService.update(id, updateCondicionIvaDto);
  }

  @Delete(':id')
  remove(@Param() { id }: IdParamDto) {
    return this.condicionIvaService.remove(id);
  }
}
