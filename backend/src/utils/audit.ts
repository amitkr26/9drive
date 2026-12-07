import { prisma } from '../config/prisma.js'
import type { Prisma } from '@prisma/client'

export async function createAuditLog(userId: string, action: string, entityType: string, entityId?: string, metadata?: Record<string, unknown>) {
  try {
    await prisma.auditLog.create({
      data: {
        userId,
        action,
        entityType,
        entityId,
        metadata: metadata ? (JSON.parse(JSON.stringify(metadata)) as Prisma.InputJsonValue) : undefined
      }
    })
  } catch (error) {
    console.error('Failed to create audit log:', error)
  }
}
