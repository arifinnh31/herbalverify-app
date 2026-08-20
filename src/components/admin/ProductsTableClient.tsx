'use client';

import { useState, useTransition } from 'react';
import { Edit, Trash2, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AdminCard } from '@/components/admin/AdminCard';
import { AdminSearchInput } from '@/components/admin/AdminSearchInput';
import { DeleteConfirmModal } from '@/components/admin/DeleteConfirmModal';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { deleteProduct } from '@/actions/products';

interface Product {
  id: string;
  name: string;
  description: string | null;
  imageUrl: string | null;
  bpomNumber: string | null;
  _count: { batches: number };
}

export function ProductsTableClient({ products }: { products: Product[] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [isPending, startTransition] = useTransition();

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (p.bpomNumber && p.bpomNumber.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return;
    startTransition(async () => {
      await deleteProduct(deleteTarget.id);
      setDeleteTarget(null);
    });
  };

  return (
    <>
      <AdminCard>
        <div className="mb-6">
          <AdminSearchInput 
            placeholder="Cari nama produk atau BPOM..." 
            value={searchTerm} 
            onChange={setSearchTerm} 
          />
        </div>

        <div className="rounded-md border overflow-x-auto max-w-full block">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="w-[80px]">Gambar</TableHead>
                <TableHead>Nama Produk</TableHead>
                <TableHead>BPOM</TableHead>
                <TableHead>Total Batch</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                    {searchTerm ? 'Tidak ada produk yang cocok.' : 'Belum ada data produk.'}
                  </TableCell>
                </TableRow>
              )}
              {filtered.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <div className="w-12 h-12 rounded-md bg-muted overflow-hidden flex items-center justify-center">
                      {product.imageUrl ? (
                        <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-xs text-muted-foreground">N/A</span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>{product.bpomNumber || '-'}</TableCell>
                  <TableCell>{product._count.batches}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Link href={`/admin/products/${product.id}/edit`}>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-brand-primary">
                          <Edit className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-muted-foreground hover:text-red-600"
                        onClick={() => setDeleteTarget(product)}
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
        title="Hapus Produk"
        itemName={deleteTarget?.name}
        description="Semua batch dan kode unik yang terkait dengan produk ini juga akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan."
      />
    </>
  );
}
