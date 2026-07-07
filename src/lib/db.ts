const { PrismaClient } from '@prisma/client'

declare global {
  var globalForPrisma: globalThis as unknown as {
    prisma: PrismaClient | undefined
  }
}

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['query'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db