'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function getBatches() {
  return prisma.batch.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      product: {
        select: { name: true },
      },
    },
  });
}

export async function createBatch(formData: FormData) {
  const batchNumber = formData.get('batchNumber') as string;
  const productId = formData.get('productId') as string;
  const productionDate = new Date(formData.get('productionDate') as string);
  const expiryDate = new Date(formData.get('expiryDate') as string);
  const factoryName = (formData.get('factoryName') as string)?.trim() || null;
  const factoryLocation = (formData.get('factoryLocation') as string)?.trim() || null;

  try {
    await prisma.batch.create({
      data: { batchNumber, productId, productionDate, expiryDate, factoryName, factoryLocation },
    });
  } catch (err: unknown) {
    if (err && typeof err === 'object' && 'code' in err && err.code === 'P2002') {
      return { error: 'Nomor batch sudah terdaftar.' };
    }
    return { error: 'Gagal menyimpan batch.' };
  }

  revalidatePath('/admin/batches');
  return { success: true };
}

export async function getBatch(id: string) {
  return prisma.batch.findUnique({
    where: { id },
    include: { product: { select: { name: true } } },
  });
}

export async function updateBatch(id: string, formData: FormData) {
  const batchNumber = formData.get('batchNumber') as string;
  const productId = formData.get('productId') as string;
  const productionDate = new Date(formData.get('productionDate') as string);
  const expiryDate = new Date(formData.get('expiryDate') as string);
  const factoryName = (formData.get('factoryName') as string)?.trim() || null;
  const factoryLocation = (formData.get('factoryLocation') as string)?.trim() || null;

  try {
    await prisma.batch.update({
      where: { id },
      data: { batchNumber, productId, productionDate, expiryDate, factoryName, factoryLocation },
    });
  } catch (err: unknown) {
    if (err && typeof err === 'object' && 'code' in err && err.code === 'P2002') {
      return { error: 'Nomor batch sudah terdaftar.' };
    }
    return { error: 'Gagal mengupdate batch.' };
  }

  revalidatePath('/admin/batches');
  return { success: true };
}

export async function deleteBatch(id: string) {
  await prisma.batch.delete({ where: { id } });
  revalidatePath('/admin/batches');
  return { success: true };
}

