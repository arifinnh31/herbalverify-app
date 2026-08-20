import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { getScanLogs, getAnomalyCount } from '@/actions/scan-logs';
import { ScanLogsTableClient } from '@/components/admin/ScanLogsTableClient';

export default async function ScanLogsPage() {
  const [scanLogs, anomalyCount] = await Promise.all([
    getScanLogs(),
    getAnomalyCount(),
  ]);

  return (
    <div className="space-y-6">
      <AdminPageHeader title="Log Scan" />
      <ScanLogsTableClient scanLogs={scanLogs} anomalyCount={anomalyCount} />
    </div>
  );
}
