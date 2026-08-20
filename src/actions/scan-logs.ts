'use server';

import { prisma } from '@/lib/prisma';

export async function getScanLogs() {
  return prisma.scanLog.findMany({
    orderBy: { scannedAt: 'desc' },
    take: 100,
    include: {
      code: {
        select: {
          code: true,
          scanCount: true,
        },
      },
    },
  });
}

export async function getAnomalyCount() {
  return prisma.code.count({
    where: {
      scanCount: { gt: 1 },
    },
  });
}
