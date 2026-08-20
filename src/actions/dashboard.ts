'use server';

import { prisma } from '@/lib/prisma';

export async function getDashboardStats() {
  const [totalProducts, totalBatches, totalCodes, usedCodes] = await Promise.all([
    prisma.product.count(),
    prisma.batch.count(),
    prisma.code.count(),
    prisma.code.count({ where: { isScanned: true } }),
  ]);

  return { totalProducts, totalBatches, totalCodes, usedCodes };
}

export async function getRecentScans(limit = 5) {
  const recentScans = await prisma.code.findMany({
    where: { isScanned: true },
    orderBy: { lastScannedAt: 'desc' },
    take: limit,
    select: {
      id: true,
      code: true,
      scanCount: true,
      lastScannedAt: true,
    },
  });

  return recentScans;
}

export async function getWeeklyScanChart() {
  const dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const result: { day: string; scans: number }[] = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const startOfDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const endOfDay = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);

    const count = await prisma.scanLog.count({
      where: {
        scannedAt: {
          gte: startOfDay,
          lt: endOfDay,
        },
      },
    });

    result.push({
      day: dayNames[startOfDay.getDay()],
      scans: count,
    });
  }

  return result;
}
