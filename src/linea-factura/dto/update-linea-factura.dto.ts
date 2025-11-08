import { PartialType } from '@nestjs/mapped-types';
import { CreateLineaFacturaDto } from './create-linea-factura.dto';

export class UpdateLineaFacturaDto extends PartialType(CreateLineaFacturaDto) {}
