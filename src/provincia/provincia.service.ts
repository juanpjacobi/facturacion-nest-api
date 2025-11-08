import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProvinciaDto } from './dto/create-provincia.dto';
import { UpdateProvinciaDto } from './dto/update-provincia.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Provincia } from './entities/provincia.entity';

@Injectable()
export class ProvinciaService {
  constructor(
    @InjectRepository(Provincia)
    private provinciaRepository: Repository<Provincia>,
  ) {}
  async create(createProvinciaDto: CreateProvinciaDto) {
    return this.provinciaRepository.save(createProvinciaDto);
  }

  async findAll() {
    return this.provinciaRepository.find();
  }

  async findOne(id: number) {
    const provincia = await this.provinciaRepository.findOne({
      where: { id_provincia: id },
    });
    if (!provincia) throw new NotFoundException('Provincia no encontrada');
    return provincia;
  }

  async update(id: number, updateProvinciaDto: UpdateProvinciaDto) {
    const provincia = await this.provinciaRepository.preload({
      id_provincia: id,
      ...updateProvinciaDto,
    });
    if (!provincia) throw new NotFoundException('Provincia no encontrada');
    return this.provinciaRepository.save(provincia);
  }

  async remove(id: number) {
    const provincia = await this.findOne(id);
    await this.provinciaRepository.remove(provincia);
    return { deleted: true };
  }
}
