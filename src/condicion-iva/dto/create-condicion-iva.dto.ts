import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import { PercentColumn } from 'src/common/decorators/percent.decorator';

export class CreateCondicionIvaDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  @MaxLength(50)
  nombre_condicion_iva: string;

  @IsNumber({ maxDecimalPlaces: 2 }, { message: 'El porcentaje debe ser numérico con hasta 2 decimales' })
  @Min(0, { message: 'El porcentaje no puede ser negativo' })
  @IsNotEmpty({ message: 'El porcentaje es obligatorio' })
  porcentaje_iva: number;

  @IsBoolean()
  @IsNotEmpty({ message: 'Discrimina iva es obligatorio' })
  discrimina_iva: boolean;
}
