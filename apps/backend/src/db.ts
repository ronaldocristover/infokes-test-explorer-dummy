import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool, PoolConfig } from 'pg';
import { databaseConfig } from './config';

const poolConfig: PoolConfig = {
  connectionString: databaseConfig.url,
  ...databaseConfig.pool,
};

const pool = new Pool(poolConfig);

const adapter = new PrismaPg(pool);

export const prisma = new PrismaClient({
  adapter,
  log: ['error', 'warn'],
});

export const prismaRead = databaseConfig.readUrl
  ? new PrismaClient({
    // @ts-ignore
    datasources: {
      db: {
        url: databaseConfig.readUrl,
      },
    } as any,
    log: ['error', 'warn'],
  })
  : prisma;
