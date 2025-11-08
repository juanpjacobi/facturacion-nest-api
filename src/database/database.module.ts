import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { envs } from 'src/config/envs';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: envs.db.host,
      port: envs.db.port,
      username: envs.db.user,
      password: envs.db.pass,
      database: envs.db.name,
      autoLoadEntities: true,
      synchronize: envs.db.sync,
      logging: envs.db.logging === 'true',
      ssl: envs.db.ssl ? { rejectUnauthorized: false } : false,
      migrationsRun: false,
    }),
  ],
})
export class DatabaseModule {}
