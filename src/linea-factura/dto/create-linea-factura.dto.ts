
import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class CreateLineaFacturaDto {
  @IsOptional()
  @IsInt() @Min(1)
  id_concepto?: number;

  @IsString() @IsNotEmpty() @MaxLength(120)
  concepto_nombre: string;

  @IsString() @IsOptional()
  descripcion?: string;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 }, { message: 'precio_unitario debe ser numérico' })
  @Min(0, { message: 'precio_unitario no puede ser negativo' })
  precio_unitario: number;             

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 }, { message: 'cantidad debe ser numérico' })
  @Min(0, { message: 'cantidad no puede ser negativa' })
  cantidad: number;                     
}
