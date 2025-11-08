import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Concepto } from './entities/concepto.entity';
import { CreateConceptoDto } from './dto/create-concepto.dto';
import { UpdateConceptoDto } from './dto/update-concepto.dto';

@Injectable()
export class ConceptoService {
  constructor(
    @InjectRepository(Concepto)
    private readonly conceptoRepository: Repository<Concepto>,
  ) {}

  async create(createConceptoDto: CreateConceptoDto) {
    const concepto = this.conceptoRepository.create(createConceptoDto);
    try {
      return await this.conceptoRepository.save(concepto);
    } catch (e: any) {
      throw new BadRequestException('No se pudo crear el concepto');
    }
  }

  findAll() {
    return this.conceptoRepository.find({ order: { id_concepto: 'ASC' } });
  }

  async findOne(id: number) {
    const concepto = await this.conceptoRepository.findOne({ where: { id_concepto: id } });
    if (!concepto) throw new NotFoundException('Concepto no encontrado');
    return concepto;
  }

  async update(id: number, updateConceptoDto: UpdateConceptoDto) {
    const concepto = await this.conceptoRepository.findOne({ where: { id_concepto: id } });
    if (!concepto) throw new NotFoundException('Concepto no encontrado');

    Object.assign(concepto, updateConceptoDto);
    try {
      return await this.conceptoRepository.save(concepto);
    } catch (e: any) {
      throw new BadRequestException('No se pudo actualizar el concepto');
    }
  }

  async remove(id: number) {
    const concepto = await this.conceptoRepository.findOne({ where: { id_concepto: id } });
    if (!concepto) throw new NotFoundException('Concepto no encontrado');
    await this.conceptoRepository.remove(concepto);
    return { deleted: true };
  }
}
