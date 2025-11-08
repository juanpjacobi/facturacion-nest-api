import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateProvinciaDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre de la provincia es obligatorio' })
  @MaxLength(50, { message: 'El nombre no puede superar los 50 caracteres' })
  nombre_provincia: string;
}
