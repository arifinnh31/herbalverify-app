'use server';

import { createClient } from '@/lib/supabase/server';

const BUCKET_NAME = 'products';
const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export async function uploadProductImage(formData: FormData) {
  const file = formData.get('file') as File;

  if (!file || file.size === 0) {
    return { error: 'Tidak ada file yang dipilih.' };
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    return { error: 'Format file tidak didukung. Gunakan JPG, PNG, atau WebP.' };
  }

  if (file.size > MAX_FILE_SIZE) {
    return { error: 'Ukuran file melebihi batas 2MB.' };
  }

  const supabase = await createClient();

  // Buat nama file unik: timestamp-randomhex.ext
  const ext = file.type === 'image/webp' ? 'webp' : file.type === 'image/png' ? 'png' : 'jpg';
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${ext}`;
  const filePath = `product-images/${fileName}`;

  const { error: uploadError } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(filePath, file, {
      cacheControl: '31536000', // Cache 1 tahun (immutable filename)
      upsert: false,
    });

  if (uploadError) {
    console.error('Upload error:', uploadError);
    return { error: `Gagal upload: ${uploadError.message}` };
  }

  // Dapatkan public URL
  const { data: { publicUrl } } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(filePath);

  return { success: true, url: publicUrl };
}

export async function deleteProductImage(imageUrl: string) {
  if (!imageUrl) return;
  
  const supabase = await createClient();

  // Ekstrak path dari URL
  const urlParts = imageUrl.split(`/storage/v1/object/public/${BUCKET_NAME}/`);
  if (urlParts.length < 2) return;
  
  const filePath = urlParts[1];
  await supabase.storage.from(BUCKET_NAME).remove([filePath]);
}
