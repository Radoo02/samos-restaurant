import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// In production we don't want verbose query logging — it spams Vercel logs.
// In dev, query logging is helpful for debugging.
const isProd = process.env.NODE_ENV === 'production'

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: isProd ? ['error', 'warn'] : ['query', 'error', 'warn'],
  })

// Cache the Prisma client on the global object in dev to avoid exhausting
// DB connections during hot-reload. In production (Vercel serverless),
// each function invocation gets its own isolate, so caching on globalThis
// is still safe and prevents connection churn within a single invocation.
if (!isProd) globalForPrisma.prisma = db
