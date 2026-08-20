import { getProducts } from '@/actions/products';
import { NewBatchForm } from '@/components/admin/NewBatchForm';

export default async function NewBatchPage() {
  const products = await getProducts();

  return <NewBatchForm products={products.map(p => ({ id: p.id, name: p.name }))} />;
}
