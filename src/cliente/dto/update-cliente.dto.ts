// update-cliente.dto.ts
import { PartialType, OmitType } from '@nestjs/mapped-types';
import { CreateClienteDto } from './create-cliente.dto';
import { ValidateNested, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { UpdateDireccionDto } from 'src/direccion/dto/update-direccion.dto';

export class UpdateClienteDto extends PartialType(
  OmitType(CreateClienteDto, ['direccion'] as const),
) {
  @IsOptional()
  @ValidateNested()
  @Type(() => UpdateDireccionDto)
  direccion?: UpdateDireccionDto;
}
