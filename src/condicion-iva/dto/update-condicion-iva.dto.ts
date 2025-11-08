import { PartialType } from '@nestjs/mapped-types';
import { CreateCondicionIvaDto } from './create-condicion-iva.dto';

export class UpdateCondicionIvaDto extends PartialType(CreateCondicionIvaDto) {}
