'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import crypto from 'crypto';

export async function getCodes(batchId?: string) {
  return prisma.code.findMany({
    where: batchId ? { batchId } : undefined,
    orderBy: { createdAt: 'desc' },
    take: 500,
  });
}

export async function getBatchesForSelect() {
  return prisma.batch.findMany({
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      batchNumber: true,
      _count: { select: { codes: true } },
    },
  });
}

export async function generateCodes(formData: FormData) {
  const batchId = formData.get('batchId') as string;
  const count = parseInt(formData.get('count') as string, 10) || 10;
  const prefix = (formData.get('prefix') as string) || 'HRB-';

  // Validasi batch exists
  const batch = await prisma.batch.findUnique({ where: { id: batchId } });
  if (!batch) {
    return { error: 'Batch tidak ditemukan' };
  }

  // Generate kode unik secara massal
  const codes: { code: string; batchId: string }[] = [];
  const existingCodes = new Set(
    (await prisma.code.findMany({ select: { code: true } })).map(c => c.code)
  );

  for (let i = 0; i < count; i++) {
    let uniqueCode: string;
    do {
      const randomPart = crypto.randomBytes(3).toString('hex').toUpperCase();
      uniqueCode = `${prefix}${randomPart}`;
    } while (existingCodes.has(uniqueCode));

    existingCodes.add(uniqueCode);
    codes.push({ code: uniqueCode, batchId });
  }

  await prisma.code.createMany({ data: codes });

  revalidatePath('/admin/codes');
  return { success: true, count: codes.length };
}

export async function deleteCode(id: string) {
  // Hapus scan logs terkait terlebih dahulu
  await prisma.scanLog.deleteMany({ where: { codeId: id } });
  await prisma.code.delete({ where: { id } });
  revalidatePath('/admin/codes');
  return { success: true };
}

