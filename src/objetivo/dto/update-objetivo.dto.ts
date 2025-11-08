import { PartialType, OmitType } from '@nestjs/mapped-types';
import { CreateObjetivoDto } from './create-objetivo.dto';
import { IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { UpdateDireccionDto } from 'src/direccion/dto/update-direccion.dto';

export class UpdateObjetivoDto extends PartialType(
  OmitType(CreateObjetivoDto, ['direccion'] as const),
) {
  @IsOptional()
  @ValidateNested()
  @Type(() => UpdateDireccionDto)
  direccion?: UpdateDireccionDto;
}
