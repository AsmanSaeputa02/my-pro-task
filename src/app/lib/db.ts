import { PrismaClient } from "@prisma/client"

const globalForPrisma = global as unknown as { prisma: PrismaClient }

export const prisma = globalForPrisma.prisma || new PrismaClient()

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma

export default prisma // อย่าลืมบรรทัดนี้ เพื่อให้ไฟล์อื่นเรียกไปใช้ได้ง่ายๆ ครับ