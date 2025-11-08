import { DataSource, In } from 'typeorm';
import { Localidad } from '../../localidad/entities/localidad.entity';
import { Provincia } from '../../provincia/entities/provincia.entity';

export async function seedLocalidades(ds: DataSource) {
  const repoLoc = ds.getRepository(Localidad);
  const repoProv = ds.getRepository(Provincia);


  const cordoba = await repoProv.findOne({ where: { nombre_provincia: 'Córdoba' } });
  if (!cordoba) {
    console.log('Provincia Córdoba no existe; omitiendo seed de localidades.');
    return;
  }

  const nombres = ['Córdoba Capital', 'Villa Carlos Paz', 'Río Cuarto', 'Villa María', 'Alta Gracia'];

  const existentes = await repoLoc.find({
    where: { nombre_localidad: In(nombres), id_provincia: cordoba.id_provincia },
    select: ['nombre_localidad'],
  });
  const existentesSet = new Set(existentes.map(e => e.nombre_localidad));

  const aInsertar = nombres
    .filter(n => !existentesSet.has(n))
    .map(n => repoLoc.create({ nombre_localidad: n, id_provincia: cordoba.id_provincia }));

  if (aInsertar.length > 0) await repoLoc.save(aInsertar);

  console.log(`Localidades (Córdoba): insertadas ${aInsertar.length}, omitidas ${nombres.length - aInsertar.length}`);
}
