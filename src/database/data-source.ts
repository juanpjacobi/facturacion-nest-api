import 'dotenv/config';
import { DataSource } from 'typeorm';

import { Cliente } from '../cliente/entities/cliente.entity';
import { Direccion } from '../direccion/entities/direccion.entity';
import { Localidad } from '../localidad/entities/localidad.entity';
import { CondicionIva } from '../condicion-iva/entities/condicion-iva.entity';
import { Provincia } from '../provincia/entities/provincia.entity';
import { Concepto } from '../concepto/entities/concepto.entity';
import { Objetivo } from '../objetivo/entities/objetivo.entity';

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT ?? 5432),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,

  entities: [Cliente, Direccion, Localidad, CondicionIva, Provincia, Concepto, Objetivo],
  synchronize: process.env.DB_SYNC === 'true', 

  logging: process.env.DB_LOGGING === 'true',


  migrations: [],
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
});
