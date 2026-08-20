import { Plus, Edit, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { AdminCard } from '@/components/admin/AdminCard';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { getProducts } from '@/actions/products';
import { ProductsTableClient } from '@/components/admin/ProductsTableClient';

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="space-y-6">
      <AdminPageHeader 
        title="Master Data Produk" 
        action={
          <Link href="/admin/products/new">
            <Button className="w-full sm:w-auto bg-brand-primary hover:bg-brand-primary/90">
              <Plus className="w-4 h-4 mr-2" /> Tambah Produk
            </Button>
          </Link>
        } 
      />

      <ProductsTableClient products={products} />
    </div>
  );
}
