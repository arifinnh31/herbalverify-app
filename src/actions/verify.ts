'use server';

import { prisma } from '@/lib/prisma';
import { headers } from 'next/headers';

export async function verifyCode(codeString: string) {
  const code = await prisma.code.findUnique({
    where: { code: codeString },
    include: {
      batch: {
        include: {
          product: true,
        },
      },
    },
  });

  if (!code) {
    return {
      status: 'invalid' as const,
      code: null,
      batch: null,
      product: null,
      message: 'Kode Tidak Ditemukan',
    };
  }

  // Ambil IP dan User Agent dari request headers
  const headersList = await headers();
  const ipAddress = headersList.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const userAgent = headersList.get('user-agent') || 'unknown';

  const isFirstScan = !code.isScanned;

  // Update data kode: increment scanCount, set timestamps
  const updatedCode = await prisma.code.update({
    where: { id: code.id },
    data: {
      isScanned: true,
      scanCount: { increment: 1 },
      firstScannedAt: isFirstScan ? new Date() : undefined,
      lastScannedAt: new Date(),
    },
  });

  // Catat ScanLog baru
  await prisma.scanLog.create({
    data: {
      codeId: code.id,
      ipAddress,
      userAgent,
    },
  });

  if (code.isScanned) {
    // Sudah pernah di-scan sebelumnya
    return {
      status: 'used' as const,
      code: updatedCode,
      batch: code.batch,
      product: code.batch.product,
    };
  }

  // Scan pertama kali
  return {
    status: 'valid' as const,
    code: updatedCode,
    batch: code.batch,
    product: code.batch.product,
  };
}
