import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CondicionIva } from './entities/condicion-iva.entity';
import { CreateCondicionIvaDto } from './dto/create-condicion-iva.dto';
import { UpdateCondicionIvaDto } from './dto/update-condicion-iva.dto';

@Injectable()
export class CondicionIvaService {
  constructor(
    @InjectRepository(CondicionIva)
    private readonly condicionIvaRepository: Repository<CondicionIva>,
  ) {}

  async create(createCondicionIvaDto: CreateCondicionIvaDto) {
    const condicionIva = this.condicionIvaRepository.create(createCondicionIvaDto);
    try {
      return await this.condicionIvaRepository.save(condicionIva);
    } catch (e: any) {
      throw new BadRequestException('No se pudo crear la condición de IVA');
    }
  }

  findAll() {
    return this.condicionIvaRepository.find({ order: { id_condicion_iva: 'ASC' } });
  }

  async findOne(id: number) {
    const condicionIva = await this.condicionIvaRepository.findOne({ where: { id_condicion_iva: id } });
    if (!condicionIva) throw new NotFoundException('Condición de IVA no encontrada');
    return condicionIva;
  }

  async update(id: number, updateCondicionIvaDto: UpdateCondicionIvaDto) {
    const condicionIva = await this.condicionIvaRepository.findOne({ where: { id_condicion_iva: id } });
    if (!condicionIva) throw new NotFoundException('Condición de IVA no encontrada');

    Object.assign(condicionIva, updateCondicionIvaDto);
    try {
      return await this.condicionIvaRepository.save(condicionIva);
    } catch (e: any) {
      throw new BadRequestException('No se pudo actualizar la condición de IVA');
    }
  }

  async remove(id: number) {
    const condicionIva = await this.condicionIvaRepository.findOne({ where: { id_condicion_iva: id } });
    if (!condicionIva) throw new NotFoundException('Condición de IVA no encontrada');
    await this.condicionIvaRepository.remove(condicionIva);
    return { deleted: true };
  }
}
