// src/objetivo/dto/create-objetivo.dto.ts
import {
  IsBoolean,
  IsDefined,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  ValidateNested,
  IsNumber,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateDireccionDto } from 'src/direccion/dto/create-direccion.dto';

export class CreateObjetivoDto {
  @IsString() @IsNotEmpty() @MaxLength(120)
  nombre_objetivo: string;

  @IsInt() @Min(1)
  id_cliente: number;

  @IsBoolean() @IsOptional()
  activo?: boolean;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  valor_hora?: number;

  @IsDefined({ message: 'La dirección es obligatoria' })
  @ValidateNested()
  @Type(() => CreateDireccionDto)
  direccion: CreateDireccionDto;
}
