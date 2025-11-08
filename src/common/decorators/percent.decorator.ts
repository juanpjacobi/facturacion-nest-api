import { Column } from "typeorm";
import { DecimalTransformer } from "../utils/decimal.transformer";

export function PercentColumn(
  name: string,
  precision = 5,
  scale = 2,
  opts: Partial<Parameters<typeof Column>[0]> = {},
) {
  return Column('numeric', {
    name,
    precision,
    scale,
    transformer: DecimalTransformer(scale),
    ...opts,
  });
}