'use client';

import { useState, useTransition } from 'react';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { updateBatch } from '@/actions/batches';

interface Batch {
  id: string;
  batchNumber: string;
  productId: string;
  productionDate: Date;
  expiryDate: Date;
  factoryName: string | null;
  factoryLocation: string | null;
}

interface EditBatchFormProps {
  batch: Batch;
  products: { id: string; name: string }[];
}

export function EditBatchForm({ batch, products }: EditBatchFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState('');

  const handleSave = (formData: FormData) => {
    setError('');
    startTransition(async () => {
      const result = await updateBatch(batch.id, formData);
      if (result?.error) {
        setError(result.error);
        return;
      }
      if (result?.success) {
        router.push('/admin/batches');
      }
    });
  };

  // Format date for input[type=date] defaultValue
  const formatDate = (date: Date) => new Date(date).toISOString().split('T')[0];

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/batches">
          <Button variant="outline" size="icon" className="h-8 w-8">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <h1 className="text-2xl font-bold text-foreground">Edit Batch</h1>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-border p-6 sm:p-8">
        {error && (
          <div className="p-3 mb-6 bg-red-50 border border-red-200 text-red-600 text-sm rounded-md">{error}</div>
        )}

        <form action={handleSave} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="productId" className="font-semibold">Pilih Produk <span className="text-red-500">*</span></Label>
            <select
              id="productId"
              name="productId"
              required
              defaultValue={batch.productId}
              disabled={isPending}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="batchNumber" className="font-semibold">Nomor Batch <span className="text-red-500">*</span></Label>
            <Input id="batchNumber" name="batchNumber" defaultValue={batch.batchNumber} required disabled={isPending} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="productionDate" className="font-semibold">Tanggal Produksi <span className="text-red-500">*</span></Label>
              <Input id="productionDate" name="productionDate" type="date" defaultValue={formatDate(batch.productionDate)} required disabled={isPending} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="expiryDate" className="font-semibold">Tanggal Kedaluwarsa <span className="text-red-500">*</span></Label>
              <Input id="expiryDate" name="expiryDate" type="date" defaultValue={formatDate(batch.expiryDate)} required disabled={isPending} />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="factoryName" className="font-semibold">Nama Pabrik / Manufaktur</Label>
            <Input id="factoryName" name="factoryName" defaultValue={batch.factoryName || ''} disabled={isPending} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="factoryLocation" className="font-semibold">Lokasi Produksi</Label>
            <Input id="factoryLocation" name="factoryLocation" defaultValue={batch.factoryLocation || ''} disabled={isPending} />
          </div>

          <div className="pt-6 border-t flex justify-end gap-4 mt-8">
            <Link href="/admin/batches">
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
