import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateLocalidadDto } from './dto/create-localidad.dto';
import { UpdateLocalidadDto } from './dto/update-localidad.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Localidad } from './entities/localidad.entity';
import { Provincia } from 'src/provincia/entities/provincia.entity';
import { Repository } from 'typeorm';

@Injectable()
export class LocalidadService {
  constructor(
    @InjectRepository(Localidad)
    private readonly localidadRepository: Repository<Localidad>,
    @InjectRepository(Provincia)
    private readonly provinciaRepository: Repository<Provincia>,
  ) {}
  async create(createLocalidadDto: CreateLocalidadDto) {
    const provincia = await this.provinciaRepository.findOne({
      where: { id_provincia: createLocalidadDto.id_provincia },
    });
    if (!provincia)
      throw new BadRequestException('La provincia referenciada no existe');

    const localidad = this.localidadRepository.create({
      nombre_localidad: createLocalidadDto.nombre_localidad,
      id_provincia: createLocalidadDto.id_provincia,
    });
    return this.localidadRepository.save(localidad);
  }

  findAll() {
    return this.localidadRepository.find({
      order: { id_localidad: 'ASC' },
      relations: { provincia: true }, 
    });
  }

  async findOne(id: number) {
    const localidad = await this.localidadRepository.findOne({
      where: { id_localidad: id },
      relations: { provincia: true },
    });
    if (!localidad) throw new NotFoundException('Localidad no encontrada');
    return localidad;
  }

  async update(id: number, dto: UpdateLocalidadDto) {
    const localidad = await this.localidadRepository.findOne({ where: { id_localidad: id } });
    if (!localidad) throw new NotFoundException('Localidad no encontrada');

    if (dto.id_provincia) {
      const prov = await this.provinciaRepository.findOne({ where: { id_provincia: dto.id_provincia } });
      if (!prov) throw new BadRequestException('La provincia referenciada no existe');
    }

    Object.assign(localidad, dto);
    return this.localidadRepository.save(localidad);
  }

  async remove(id: number) {
    const localidad = await this.localidadRepository.findOne({ where: { id_localidad: id } });
    if (!localidad) throw new NotFoundException('Localidad no encontrada');
    await this.localidadRepository.remove(localidad);
    return { deleted: true };
  }
}
