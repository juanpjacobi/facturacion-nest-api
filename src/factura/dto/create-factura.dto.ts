import {
  IsArray,
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  ValidateNested,
  IsNumber,
  Max,
  IsDateString,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateLineaFacturaDto } from 'src/linea-factura/dto/create-linea-factura.dto';

export class CreateFacturaDto {
  @IsInt()
  @Min(1)
  id_cliente: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  id_objetivo?: number;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  cliente_razon_social?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  cliente_identificador_fiscal?: string;

  @IsOptional()
  @IsString()
  @MaxLength(80)
  cliente_condicion_iva_nombre?: string;

  @IsOptional()
  @IsString()
  @MaxLength(240)
  cliente_direccion_texto?: string;

  @IsOptional()
  @IsBoolean()
  discrimina_iva?: boolean;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(100)
  porcentaje_iva?: number;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  objetivo_nombre?: string;

  @IsOptional()
  @IsString()
  @MaxLength(240)
  objetivo_direccion_texto?: string;

  @IsOptional()
  @IsDateString(
    {},
    { message: 'fecha_comprobante debe tener formato YYYY-MM-DD' },
  )
  fecha_comprobante?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateLineaFacturaDto)
  lineas: CreateLineaFacturaDto[];

  @IsOptional()
  @IsString()
  observaciones?: string;
}
