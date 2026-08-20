'use client';

import { useState, useTransition } from 'react';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ImageUpload } from '@/components/admin/ImageUpload';
import { BadgeSelector } from '@/components/admin/BadgeSelector';
import { updateProduct } from '@/actions/products';

interface Product {
  id: string;
  name: string;
  description: string | null;
  imageUrl: string | null;
  bpomNumber: string | null;
  badges: string[];
}

export function EditProductForm({ product }: { product: Product }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState('');
  const [imageUrl, setImageUrl] = useState(product.imageUrl || '');
  const [badges, setBadges] = useState<string[]>(product.badges);

  const handleSave = (formData: FormData) => {
    setError('');

    // Inject image URL dan badges ke formData
    formData.set('imageUrl', imageUrl);
    formData.set('badges', badges.join(','));

    startTransition(async () => {
      const result = await updateProduct(product.id, formData);
      if (result?.error) {
        setError(result.error);
        return;
      }
      if (result?.success) {
        router.push('/admin/products');
      }
    });
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/products">
          <Button variant="outline" size="icon" className="h-8 w-8">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <h1 className="text-2xl font-bold text-foreground">Edit Produk</h1>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-border p-6 sm:p-8">
        {error && (
          <div className="p-3 mb-6 bg-red-50 border border-red-200 text-red-600 text-sm rounded-md">{error}</div>
        )}

        <form action={handleSave} className="space-y-8">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-base font-semibold">Nama Produk <span className="text-red-500">*</span></Label>
            <Input id="name" name="name" defaultValue={product.name} placeholder="Contoh: Madu Hitam Pahit Premium" required disabled={isPending} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-base font-semibold">Deskripsi</Label>
            <textarea 
              id="description" 
              name="description"
              defaultValue={product.description || ''}
              placeholder="Jelaskan detail mengenai produk ini..." 
              className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 min-h-[120px]"
              disabled={isPending}
            />
          </div>

          {/* Image Upload */}
          <div className="space-y-2">
            <Label className="text-base font-semibold">Gambar Produk</Label>
            <ImageUpload
              currentImageUrl={product.imageUrl}
              onImageUploaded={(url) => setImageUrl(url)}
              onImageRemoved={() => setImageUrl('')}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="bpomNumber" className="text-base font-semibold">Nomor BPOM</Label>
            <Input id="bpomNumber" name="bpomNumber" defaultValue={product.bpomNumber || ''} placeholder="Contoh: TR123456" disabled={isPending} />
          </div>

          {/* Badge Selector */}
          <BadgeSelector defaultBadges={product.badges} onChange={setBadges} />

          <div className="pt-6 border-t flex justify-end gap-4">
            <Link href="/admin/products">
              <Button type="button" variant="outline" disabled={isPending}>Batal</Button>
            </Link>
            <Button type="submit" className="bg-brand-primary hover:bg-brand-primary/90" disabled={isPending}>
              {isPending ? (
                <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Menyimpan...</>
              ) : (
                <><Save className="w-4 h-4 mr-2" /> Simpan Perubahan</>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
