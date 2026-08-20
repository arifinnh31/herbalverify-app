'use client';

import { useTransition } from 'react';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { createBatch } from '@/actions/batches';

interface NewBatchFormProps {
  products: { id: string; name: string }[];
}

export function NewBatchForm({ products }: NewBatchFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleSave = (formData: FormData) => {
    startTransition(async () => {
      const result = await createBatch(formData);
      if (result?.success) {
        router.push('/admin/batches');
      }
    });
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/batches">
          <Button variant="outline" size="icon" className="h-8 w-8">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <h1 className="text-2xl font-bold text-foreground">Tambah Batch Produksi</h1>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-border p-6 sm:p-8">
        <form action={handleSave} className="space-y-6">
          
          <div className="space-y-2">
            <Label htmlFor="productId" className="font-semibold">Pilih Produk <span className="text-red-500">*</span></Label>
            <select
              id="productId"
              name="productId"
              required
              disabled={isPending || products.length === 0}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {products.length === 0 && <option value="">Belum ada produk — buat produk terlebih dahulu</option>}
              <option value="">Pilih produk untuk batch ini</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="batchNumber" className="font-semibold">Nomor Batch <span className="text-red-500">*</span></Label>
            <Input id="batchNumber" name="batchNumber" placeholder="Contoh: HRB-PRD-2026-05" required disabled={isPending} />
            <p className="text-xs text-muted-foreground">Nomor unik yang biasa dicetak di bawah kemasan/botol bersama tanggal kedaluwarsa.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="productionDate" className="font-semibold">Tanggal Produksi <span className="text-red-500">*</span></Label>
              <Input id="productionDate" name="productionDate" type="date" required disabled={isPending} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="expiryDate" className="font-semibold">Tanggal Kedaluwarsa <span className="text-red-500">*</span></Label>
              <Input id="expiryDate" name="expiryDate" type="date" required disabled={isPending} />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="factoryName" className="font-semibold">Nama Pabrik / Manufaktur</Label>
            <Input id="factoryName" name="factoryName" placeholder="Contoh: PT. Herbal Nusantara Sejahtera" disabled={isPending} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="factoryLocation" className="font-semibold">Lokasi Produksi</Label>
            <Input id="factoryLocation" name="factoryLocation" placeholder="Contoh: Bogor, Jawa Barat, Indonesia" disabled={isPending} />
          </div>

          <div className="pt-6 border-t flex justify-end gap-4 mt-8">
            <Link href="/admin/batches">
              <Button type="button" variant="outline" disabled={isPending}>Batal</Button>
            </Link>
            <Button type="submit" className="bg-brand-primary hover:bg-brand-primary/90" disabled={isPending}>
              {isPending ? (
                <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Menyimpan...</>
              ) : (
                <><Save className="w-4 h-4 mr-2" /> Simpan Batch</>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
