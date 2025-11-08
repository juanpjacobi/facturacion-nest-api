import { DataSource, In } from 'typeorm';
import { Provincia } from '../../provincia/entities/provincia.entity';

export async function seedProvincias(ds: DataSource) {
  const repo = ds.getRepository(Provincia);

  const nombres = [
    'Buenos Aires',
    'Ciudad Autónoma de Buenos Aires',
    'Catamarca',
    'Chaco',
    'Chubut',
    'Córdoba',
    'Corrientes',
    'Entre Ríos',
    'Formosa',
    'Jujuy',
    'La Pampa',
    'La Rioja',
    'Mendoza',
    'Misiones',
    'Neuquén',
    'Río Negro',
    'Salta',
    'San Juan',
    'San Luis',
    'Santa Cruz',
    'Santa Fe',
    'Santiago del Estero',
    'Tierra del Fuego',
    'Tucumán',
  ];

  const existentes = await repo.find({
    where: { nombre_provincia: In(nombres) },
    select: ['nombre_provincia'],
  });
  const existentesSet = new Set(existentes.map(e => e.nombre_provincia));

  const aInsertar = nombres
    .filter(nombre => !existentesSet.has(nombre))
    .map(nombre => repo.create({ nombre_provincia: nombre }));

  if (aInsertar.length > 0) {
    await repo.save(aInsertar);
  }

  console.log(
    `Provincias: insertadas ${aInsertar.length}, omitidas ${nombres.length - aInsertar.length}`,
  );
}
