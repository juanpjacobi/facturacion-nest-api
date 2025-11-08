import { IsInt, IsNotEmpty, IsString, MaxLength, Min } from 'class-validator';

export class CreateLocalidadDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre de la localidad es obligatorio' })
  @MaxLength(50, { message: 'El nombre no puede superar los 50 caracteres' })
  nombre_localidad: string;

  @IsInt({ message: 'id_provincia debe ser un entero' })
  @IsNotEmpty({ message: 'El id_provincia de la localidad es obligatorio' })
  @Min(1, { message: 'id_provincia debe ser >= 1' })
  id_provincia: number;
}
