import { DataSource, In } from 'typeorm';
import { Concepto } from '../../concepto/entities/concepto.entity';

export async function seedConceptos(ds: DataSource) {
  const conceptoRepository = ds.getRepository(Concepto);

  const conceptos = [
    {
      nombre_concepto: 'Horas de servicios prestados',
      descripcion: 'Trabajo por hora en objetivos asignados',
      precio_unitario_default: null, // se toma del cliente/objetivo
      signo: 1,
    },
    {
      nombre_concepto: 'Viáticos',
      descripcion: 'Gastos por desplazamientos o viajes',
      precio_unitario_default: null,
      signo: 1,
    },
    {
      nombre_concepto: 'Descuento comercial',
      descripcion: 'Bonificación o descuento aplicado a la factura',
      precio_unitario_default: null,
      signo: -1,
    },
  ];

  const existentes = await conceptoRepository.find({
    where: {
      nombre_concepto: In(conceptos.map((c) => c.nombre_concepto)),
    },
    select: ['nombre_concepto'],
  });

  const existentesSet = new Set(existentes.map((e) => e.nombre_concepto));

  const aInsertar = conceptos
    .filter((c) => !existentesSet.has(c.nombre_concepto))
    .map((c) => conceptoRepository.create(c));

  if (aInsertar.length > 0) {
    await conceptoRepository.save(aInsertar);
  }

  console.log(
    `Conceptos: insertados ${aInsertar.length}, omitidos ${
      conceptos.length - aInsertar.length
    }`
  );
}
