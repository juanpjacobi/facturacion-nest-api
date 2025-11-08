import dataSource from './data-source';
import { seedClientes } from './seeds/clientes.seed';
import { seedConceptos } from './seeds/conceptos.seed';
import { seedCondicionIva } from './seeds/condicion-iva.seed';
import { seedLocalidades } from './seeds/localidades.seed';
import { seedProvincias } from './seeds/provincias.seed';

(async () => {
  await dataSource.initialize();
  try {
    await seedProvincias(dataSource);
    await seedLocalidades(dataSource);
    await seedCondicionIva(dataSource);
    await seedConceptos(dataSource);
    await seedClientes(dataSource);
    console.log('Seed completado');
  } catch (e) {
    console.error('Error al ejecutar seed:', e);
    process.exit(1);
  } finally {
    await dataSource.destroy();
  }
})();
