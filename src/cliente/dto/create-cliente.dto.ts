import {
  IsBoolean,
  IsDefined,
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateDireccionDto } from 'src/direccion/dto/create-direccion.dto';
import { MoneyColumn } from 'src/common/decorators/decimal.decorator';

export class CreateClienteDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  razon_social: string;

  @IsString()
  @IsOptional()
  @MaxLength(120)
  nombre_fantasia?: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  identificador_fiscal: string;

  @IsString()
  @IsOptional()
  @MaxLength(30)
  telefono?: string;

  @IsEmail()
  @IsOptional()
  @MaxLength(120)
  email?: string;

@IsNumber({ maxDecimalPlaces: 2 }, { message: 'El valor hora ser un número con hasta 2 decimales' })
@IsOptional()
  valor_hora: number | null;

  @IsInt()
  @Min(1)
  id_condicion_iva: number;

  @IsString()
  @IsOptional()
  @MaxLength(30)
  ingresos_brutos?: string;

  @IsString()
  @IsOptional()
  @MaxLength(120)
  contacto_nombre?: string;

  @IsString()
  @IsOptional()
  @MaxLength(30)
  contacto_telefono?: string;

  @IsEmail()
  @IsOptional()
  @MaxLength(120)
  contacto_email?: string;

  @IsString()
  @IsOptional()
  observaciones?: string;

  @IsBoolean()
  @IsOptional()
  activo?: boolean;

  @IsDefined({ message: 'La dirección es obligatoria' })
  @ValidateNested()
  @Type(() => CreateDireccionDto)
  direccion: CreateDireccionDto;
}
