
import { Column } from 'typeorm';
import { DecimalTransformer } from '../utils/decimal.transformer';


export function MoneyColumn(name: string, precision = 12, scale = 2, opts: Partial<Parameters<typeof Column>[0]> = {}) {
  return Column('numeric', {
    name, precision, scale,
    transformer: DecimalTransformer(scale),
    ...opts,
  });
}
