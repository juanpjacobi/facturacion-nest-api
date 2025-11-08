import { Type } from 'class-transformer';
import { IsInt, Min } from 'class-validator';

export class IdParamDto {
  @Type(() => Number) 
  @IsInt({ message: 'El id debe ser un entero válido' })
  @Min(1, { message: 'El id debe ser mayor o igual a 1' })
  id: number;
}
