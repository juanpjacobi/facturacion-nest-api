import 'dotenv/config';
import * as joi from 'joi';

interface EnvVars {
  PORT: number;
  DB_SYNC: boolean;
  DB_LOGGING: string | boolean;
  DB_HOST: string;
  DB_PORT: number;
  DB_USER: string;
  DB_PASS: string;
  DB_NAME: string;
  DB_SSL: boolean;
}

const envsSchema = joi
  .object({
    PORT: joi.number().required(),
    DB_SYNC: joi.boolean().truthy('true').falsy('false').default(true),
    DB_LOGGING: joi.alternatives(joi.string(), joi.boolean()).default('all'),
    DB_HOST: joi.string().required(),
    DB_PORT: joi.number().default(5432),
    DB_USER: joi.string().required(),
    DB_PASS: joi.string().allow('').required(),
    DB_NAME: joi.string().required(),
    DB_SSL: joi.boolean().truthy('true').falsy('false').default(false),
  })
  .unknown(true);

const { error, value } = envsSchema.validate({
  ...process.env,
});

if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

const envVars: EnvVars = value;

export const envs = {
  port: envVars.PORT,

  db: {
    host: envVars.DB_HOST,
    port: envVars.DB_PORT,
    user: envVars.DB_USER,
    pass: envVars.DB_PASS,
    name: envVars.DB_NAME,
    ssl: envVars.DB_SSL,
    sync: envVars.DB_SYNC,
    logging: envVars.DB_LOGGING,
  },
};
