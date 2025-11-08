import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { LineaFacturaService } from './linea-factura.service';
import { CreateLineaFacturaDto } from './dto/create-linea-factura.dto';
import { UpdateLineaFacturaDto } from './dto/update-linea-factura.dto';

@Controller('linea-factura')
export class LineaFacturaController {
  constructor(private readonly lineaFacturaService: LineaFacturaService) {}

  @Post()
  create(@Body() createLineaFacturaDto: CreateLineaFacturaDto) {
    return this.lineaFacturaService.create(createLineaFacturaDto);
  }

  @Get()
  findAll() {
    return this.lineaFacturaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.lineaFacturaService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateLineaFacturaDto: UpdateLineaFacturaDto) {
    return this.lineaFacturaService.update(+id, updateLineaFacturaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.lineaFacturaService.remove(+id);
  }
}
