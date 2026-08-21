// Set DATABASE_URL before Prisma loads
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = 'file:/tmp/prisma.db';
}

import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient() {
  try {
    return new PrismaClient();
  } catch {
    return null;
  }
}

export const db = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production' && db) globalForPrisma.prisma = db;
