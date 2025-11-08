import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateDireccionDto {
  @IsString()
  @IsNotEmpty({ message: 'La calle es obligatoria' })
  @MaxLength(30)
  calle: string;

  @IsString()
  @IsNotEmpty({ message: 'La numeracion es obligatoria' })
  @MaxLength(30)
  numeracion: string;

  @IsString()
  @IsNotEmpty({ message: 'El barrio es obligatorio' })
  @MaxLength(30)
  barrio: string;

  @IsString()
  @IsOptional()
  @MaxLength(10)
  piso?: string;

  @IsString()
  @IsOptional()
  @MaxLength(10)
  departamento?: string;

  @IsInt({ message: 'id_localidad debe ser entero' })
  @IsNotEmpty({ message: 'La numeracion es obligatoria' })
  @Min(1, { message: 'id_localidad debe ser >= 1' })
  id_localidad: number;
}
