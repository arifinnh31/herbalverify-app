import { notFound } from 'next/navigation';
import { getBatch } from '@/actions/batches';
import { getProducts } from '@/actions/products';
import { EditBatchForm } from '@/components/admin/EditBatchForm';

interface EditBatchPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditBatchPage({ params }: EditBatchPageProps) {
  const { id } = await params;
  const [batch, products] = await Promise.all([
    getBatch(id),
    getProducts(),
  ]);

  if (!batch) {
    notFound();
  }

  return (
    <EditBatchForm
      batch={batch}
      products={products.map(p => ({ id: p.id, name: p.name }))}
    />
  );
}
