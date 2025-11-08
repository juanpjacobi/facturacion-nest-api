// src/database/seeds/clientes.seed.ts
import { DataSource } from 'typeorm';
import { Cliente } from '../../cliente/entities/cliente.entity';
import { Direccion } from '../../direccion/entities/direccion.entity';
import { Localidad } from '../../localidad/entities/localidad.entity';
import { CondicionIva } from '../../condicion-iva/entities/condicion-iva.entity';

export async function seedClientes(ds: DataSource) {
  const clienteRepository = ds.getRepository(Cliente);
  const direccionRepository = ds.getRepository(Direccion);
  const localidadRepository = ds.getRepository(Localidad);
  const condicionIvaRepository = ds.getRepository(CondicionIva);

  // Helpers para buscar FKs por nombre
  async function findCondIva(nombre: string) {
    const c = await condicionIvaRepository.findOne({
      where: { nombre_condicion_iva: nombre },
    });
    if (!c)
      throw new Error(
        `Condición IVA "${nombre}" no encontrada (ejecuta seed de condición_iva primero)`,
      );
    return c;
  }

  async function findLocalidad(nombre: string) {
    const l = await localidadRepository.findOne({
      where: { nombre_localidad: nombre },
    });
    if (!l)
      throw new Error(
        `Localidad "${nombre}" no encontrada (ejecuta seed de localidades primero)`,
      );
    return l;
  }

  // Datos demo
  const data = [
    {
      razon_social: 'ACME S.A.',
      nombre_fantasia: 'ACME',
      identificador_fiscal: '30-12345678-9',
      telefono: '351-555-0000',
      email: 'contacto@acme.com',
      valor_hora: 15000.00,
      condicionIvaNombre: 'Responsable Inscripto',
      ingresos_brutos: '901-123456-7',
      contacto_nombre: 'María Perez',
      contacto_telefono: '351-555-0001',
      contacto_email: 'maria.perez@acme.com',
      observaciones: 'Cliente corporativo',
      direccion: {
        calle: 'San Martín',
        numeracion: '1234',
        barrio: 'Centro',
        piso: '2',
        departamento: 'A',
        localidadNombre: 'Córdoba Capital',
      },
    },
    {
      razon_social: 'Juan Gómez',
      nombre_fantasia: null,
      identificador_fiscal: '20-23456789-0',
      telefono: '351-444-1111',
      email: 'juan.gomez@example.com',
      valor_hora: null,
      condicionIvaNombre: 'Monotributista',
      ingresos_brutos: null,
      contacto_nombre: null,
      contacto_telefono: null,
      contacto_email: null,
      observaciones: null,
      direccion: {
        calle: 'Belgrano',
        numeracion: '567',
        barrio: 'Nueva Córdoba',
        piso: null,
        departamento: null,
        localidadNombre: 'Córdoba Capital',
      },
    },
  ];

  for (const item of data) {
    const cond = await findCondIva(item.condicionIvaNombre);
    const loc = await findLocalidad(item.direccion.localidadNombre);

    // Idempotencia por identificador_fiscal
    let cliente = await clienteRepository.findOne({
      where: { identificador_fiscal: item.identificador_fiscal },
      relations: { direccion: true }, // por si ya tiene dirección
    });

    if (!cliente) {
      // 1) Crear cliente (sin dirección todavía)
      cliente = clienteRepository.create({
        razon_social: item.razon_social,
        nombre_fantasia: item.nombre_fantasia ?? null,
        identificador_fiscal: item.identificador_fiscal,
        telefono: item.telefono ?? null,
        email: item.email ?? null,
        valor_hora: item.valor_hora,
        id_condicion_iva: cond.id_condicion_iva,
        ingresos_brutos: item.ingresos_brutos ?? null,
        contacto_nombre: item.contacto_nombre ?? null,
        contacto_telefono: item.contacto_telefono ?? null,
        contacto_email: item.contacto_email ?? null,
        observaciones: item.observaciones ?? null,
        activo: true,
      });
      cliente = await clienteRepository.save(cliente);

      // 2) Crear dirección asociada (dueña: direcciones.cliente_id)
      const dir = direccionRepository.create({
        calle: item.direccion.calle,
        numeracion: item.direccion.numeracion,
        barrio: item.direccion.barrio,
        piso: item.direccion.piso ?? null,
        departamento: item.direccion.departamento ?? null,
        id_localidad: loc.id_localidad,
        // asociar por relación (TypeORM setea cliente_id)
        cliente: { id_cliente: cliente.id_cliente } as any,
      });
      await direccionRepository.save(dir);
    } else {
      // Si ya existe el cliente, asegurar que tenga dirección
      if (!cliente.direccion) {
        const dir = direccionRepository.create({
          calle: item.direccion.calle,
          numeracion: item.direccion.numeracion,
          barrio: item.direccion.barrio,
          piso: item.direccion.piso ?? null,
          departamento: item.direccion.departamento ?? null,
          id_localidad: loc.id_localidad,
          cliente: { id_cliente: cliente.id_cliente } as any,
        });
        await direccionRepository.save(dir);
      }
      // (Opcional) podrías actualizar la dirección existente aquí si querés alinearla al seed.
    }
  }

  console.log('Clientes: seed ejecutado (idempotente por identificador_fiscal)');
}
