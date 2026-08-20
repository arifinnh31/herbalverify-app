'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { deleteProductImage } from '@/actions/upload';

export async function getProducts() {
  return prisma.product.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      _count: {
        select: { batches: true },
      },
    },
  });
}

export async function createProduct(formData: FormData) {
  const name = formData.get('name') as string;
  const description = (formData.get('description') as string)?.trim() || null;
  const bpomNumber = (formData.get('bpomNumber') as string)?.trim() || null;
  const imageUrl = (formData.get('imageUrl') as string)?.trim() || null;
  const badgesRaw = (formData.get('badges') as string) || '';
  const badges = badgesRaw 
    ? badgesRaw.split(',').map(b => b.trim()).filter(Boolean) 
    : [];

  try {
    await prisma.product.create({
      data: { name, description, bpomNumber, imageUrl, badges },
    });
  } catch (err: unknown) {
    if (err && typeof err === 'object' && 'code' in err && err.code === 'P2002') {
      return { error: 'Nomor BPOM sudah terdaftar di produk lain.' };
    }
    return { error: 'Gagal menyimpan produk. Silakan coba lagi.' };
  }

  revalidatePath('/admin/products');
  return { success: true };
}

export async function deleteProduct(id: string) {
  // Ambil data produk dulu untuk mendapat URL gambar
  const product = await prisma.product.findUnique({ where: { id }, select: { imageUrl: true } });
  
  // Hapus produk dari database (cascade hapus batch & kode)
  await prisma.product.delete({ where: { id } });
  
  // Hapus gambar dari Supabase Storage jika ada
  if (product?.imageUrl) {
    await deleteProductImage(product.imageUrl);
  }

  revalidatePath('/admin/products');
  return { success: true };
}

export async function getProduct(id: string) {
  return prisma.product.findUnique({ where: { id } });
}

export async function updateProduct(id: string, formData: FormData) {
  const name = formData.get('name') as string;
  const description = (formData.get('description') as string)?.trim() || null;
  const bpomNumber = (formData.get('bpomNumber') as string)?.trim() || null;
  const newImageUrl = (formData.get('imageUrl') as string)?.trim() || null;
  const badgesRaw = (formData.get('badges') as string) || '';
  const badges = badgesRaw 
    ? badgesRaw.split(',').map(b => b.trim()).filter(Boolean) 
    : [];

  // Ambil data lama untuk cek apakah gambar berubah
  const existingProduct = await prisma.product.findUnique({ where: { id }, select: { imageUrl: true } });
  const oldImageUrl = existingProduct?.imageUrl;

  try {
    await prisma.product.update({
      where: { id },
      data: { name, description, bpomNumber, imageUrl: newImageUrl, badges },
    });
  } catch (err: unknown) {
    if (err && typeof err === 'object' && 'code' in err && err.code === 'P2002') {
      return { error: 'Nomor BPOM sudah terdaftar di produk lain.' };
    }
    return { error: 'Gagal mengupdate produk. Silakan coba lagi.' };
  }

  // Hapus gambar lama dari Storage jika gambar berubah atau dihapus
  if (oldImageUrl && oldImageUrl !== newImageUrl) {
    await deleteProductImage(oldImageUrl);
  }

  revalidatePath('/admin/products');
  return { success: true };
}
