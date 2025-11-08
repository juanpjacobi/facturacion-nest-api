import {
  IsIn,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { MoneyColumn } from 'src/common/decorators/decimal.decorator';

export class CreateConceptoDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre del concepto es obligatorio' })
  @MaxLength(80)
  nombre_concepto: string;

  @IsString()
  @IsOptional()
  @MaxLength(255)
  descripcion?: string;

  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'Debe ser un número con hasta 2 decimales' },
  )
  @IsOptional()
  precio_unitario_default?: number;

  @IsIn([1, -1], { message: 'signo debe ser +1 o -1' })
  signo: number;
}
