import { ValueTransformer } from 'typeorm';

export const DecimalTransformer = (digits = 2): ValueTransformer => ({
  to: (value?: number | string | null) => {
    if (value === null || value === undefined) return null;
    const n = typeof value === 'string' ? Number(value) : value;
    if (Number.isNaN(n)) return null;
    return n.toFixed(digits); // se guarda como texto "con 2 decimales" en numeric
  },
  from: (value?: string | null) => {
    if (value === null || value === undefined) return null as any;
    const n = Number(value);
    return Number.isNaN(n) ? null as any : n; // en TS trabajás con number
  },
});
