export const databaseConfig = {
  url: process.env.DATABASE_URL!,
  readUrl: process.env.DATABASE_READ_URL,
  pool: {
    max: 20,
    min: 5,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000,
    statementTimeout: 10000,
    queryTimeout: 10000,
  },
} as const;
