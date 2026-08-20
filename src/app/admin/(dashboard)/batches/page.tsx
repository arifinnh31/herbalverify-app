import { Plus } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { AdminCard } from '@/components/admin/AdminCard';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { getBatches } from '@/actions/batches';
import { BatchesTableClient } from '@/components/admin/BatchesTableClient';

export default async function BatchesPage() {
  const batches = await getBatches();

  return (
    <div className="space-y-6">
      <AdminPageHeader 
        title="Manajemen Batch" 
        action={
          <Link href="/admin/batches/new">
            <Button className="w-full sm:w-auto bg-brand-primary hover:bg-brand-primary/90">
              <Plus className="w-4 h-4 mr-2" /> Tambah Batch
            </Button>
          </Link>
        } 
      />

      <BatchesTableClient batches={batches} />
    </div>
  );
}
