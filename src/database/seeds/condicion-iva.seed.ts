import { DataSource, In } from 'typeorm';
import { CondicionIva } from '../../condicion-iva/entities/condicion-iva.entity';

export async function seedCondicionIva(ds: DataSource) {
  const condicionIvaRepository = ds.getRepository(CondicionIva);

  const condiciones = [
    {
      nombre_condicion_iva: 'Responsable Inscripto',
      porcentaje_iva: 21.0,
      discrimina_iva: true,
    },
    {
      nombre_condicion_iva: 'Monotributista',
      porcentaje_iva: 0.0,
      discrimina_iva: false,
    },
    {
      nombre_condicion_iva: 'Consumidor Final',
      porcentaje_iva: 21.0,
      discrimina_iva: true,
    },
    {
      nombre_condicion_iva: 'Exento',
      porcentaje_iva: 0.0,
      discrimina_iva: false,
    },
    {
      nombre_condicion_iva: 'No Responsable',
      porcentaje_iva: 0.0,
      discrimina_iva: false,
    },
  ];

  const existentes = await condicionIvaRepository.find({
    where: {
      nombre_condicion_iva: In(condiciones.map((c) => c.nombre_condicion_iva)),
    },
    select: ['nombre_condicion_iva'],
  });

  const existentesSet = new Set(existentes.map((e) => e.nombre_condicion_iva));

  const aInsertar = condiciones
    .filter((c) => !existentesSet.has(c.nombre_condicion_iva))
    .map((c) => condicionIvaRepository.create(c));

  if (aInsertar.length > 0) {
    await condicionIvaRepository.save(aInsertar);
  }

  console.log(
    `Condiciones de IVA: insertadas ${aInsertar.length}, omitidas ${
      condiciones.length - aInsertar.length
    }`,
  );
}
