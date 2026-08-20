import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { getBatchesForSelect } from '@/actions/codes';
import { CodesGenerateForm } from '@/components/admin/CodesGenerateForm';
import { CodesPageClient } from '@/components/admin/CodesTableClient';

export default async function CodesPage() {
  const batches = await getBatchesForSelect();

  return (
    <div className="space-y-6">
      <AdminPageHeader title="Generate Kode Unik" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <CodesGenerateForm batches={batches} />
        <CodesPageClient batches={batches} />
      </div>
    </div>
  );
}
