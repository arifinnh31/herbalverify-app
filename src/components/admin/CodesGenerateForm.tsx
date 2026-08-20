'use client';

import { useState, useTransition } from 'react';
import { Zap, Loader2, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AdminCard } from '@/components/admin/AdminCard';
import { generateCodes } from '@/actions/codes';

interface CodesGenerateFormProps {
  batches: { id: string; batchNumber: string; _count: { codes: number } }[];
}

export function CodesGenerateForm({ batches }: CodesGenerateFormProps) {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<{ success?: boolean; count?: number; error?: string } | null>(null);

  const handleGenerate = (formData: FormData) => {
    setResult(null);
    startTransition(async () => {
      const res = await generateCodes(formData);
      setResult(res);
    });
  };

  return (
    <AdminCard className="col-span-1 h-fit p-6">
      <h2 className="font-semibold text-lg mb-6">Pengaturan Generate</h2>
      
      <form action={handleGenerate} className="space-y-4">
        <div className="space-y-2">
          <Label>Batch Produksi</Label>
          <select 
            name="batchId"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={isPending || batches.length === 0}
          >
            {batches.length === 0 && <option>Belum ada batch</option>}
            {batches.map(b => (
              <option key={b.id} value={b.id}>{b.batchNumber}</option>
            ))}
          </select>
        </div>
        
        <div className="space-y-2">
          <Label>Jumlah Kode</Label>
          <Input name="count" type="number" defaultValue="10" min="1" max="1000" disabled={isPending} />
        </div>
        
        <div className="space-y-2">
          <Label>Format Prefix</Label>
          <Input name="prefix" type="text" defaultValue="HRB-2026-" disabled={isPending} />
        </div>
        
        <div className="pt-4 border-t border-border">
          <Button 
            type="submit"
            className="w-full bg-amber-500 hover:bg-amber-600 text-white"
            disabled={isPending || batches.length === 0}
          >
            {isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Memproses...
              </>
            ) : (
              <>
                <Zap className="w-4 h-4 mr-2" />
                Generate Kode Sekarang
              </>
            )}
          </Button>
        </div>

        {result?.success && (
          <div className="flex items-center gap-2 text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Berhasil generate {result.count} kode!</span>
          </div>
        )}
        {result?.error && (
          <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {result.error}
          </div>
        )}
      </form>
    </AdminCard>
  );
}
