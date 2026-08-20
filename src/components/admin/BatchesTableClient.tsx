'use client';

import { useState, useTransition } from 'react';
import { Edit, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AdminCard } from '@/components/admin/AdminCard';
import { AdminSearchInput } from '@/components/admin/AdminSearchInput';
import { DeleteConfirmModal } from '@/components/admin/DeleteConfirmModal';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { deleteBatch } from '@/actions/batches';

interface BatchWithProduct {
  id: string;
  batchNumber: string;
  productionDate: Date;
  expiryDate: Date;
  factoryName: string | null;
  product: { name: string };
}

export function BatchesTableClient({ batches }: { batches: BatchWithProduct[] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<BatchWithProduct | null>(null);
  const [isPending, startTransition] = useTransition();

  const filtered = batches.filter(b =>
    b.batchNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (b.factoryName && b.factoryName.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return;
    startTransition(async () => {
      await deleteBatch(deleteTarget.id);
      setDeleteTarget(null);
    });
  };

  return (
    <>
      <AdminCard>
        <div className="mb-6">
          <AdminSearchInput 
            placeholder="Cari nomor batch, produk, atau pabrik..." 
            value={searchTerm} 
            onChange={setSearchTerm} 
          />
        </div>

        <div className="rounded-md border overflow-x-auto max-w-full block">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead>No. Batch</TableHead>
                <TableHead>Produk</TableHead>
                <TableHead>Tgl Produksi</TableHead>
                <TableHead>Tgl Expired</TableHead>
                <TableHead>Pabrik</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                    {searchTerm ? 'Tidak ada batch yang cocok.' : 'Belum ada data batch.'}
                  </TableCell>
                </TableRow>
              )}
              {filtered.map((batch) => (
                <TableRow key={batch.id}>
                  <TableCell className="font-mono font-medium">{batch.batchNumber}</TableCell>
                  <TableCell>{batch.product.name}</TableCell>
                  <TableCell>{new Date(batch.productionDate).toLocaleDateString('id-ID')}</TableCell>
                  <TableCell>{new Date(batch.expiryDate).toLocaleDateString('id-ID')}</TableCell>
                  <TableCell>{batch.factoryName || '-'}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Link href={`/admin/batches/${batch.id}/edit`}>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-brand-primary">
                          <Edit className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-red-600"
                        onClick={() => setDeleteTarget(batch)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </AdminCard>

      <DeleteConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        isPending={isPending}
        title="Hapus Batch"
        itemName={deleteTarget?.batchNumber}
        description="Semua kode unik yang terkait dengan batch ini juga akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan."
      />
    </>
  );
}
