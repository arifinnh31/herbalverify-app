import { Package, Factory, Key, Smartphone, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DashboardStatCard } from '@/components/admin/DashboardStatCard';
import { DashboardChart } from '@/components/admin/DashboardChart';
import { getDashboardStats, getRecentScans, getWeeklyScanChart } from '@/actions/dashboard';

export default async function AdminDashboard() {
  const [stats, recentScans, chartData] = await Promise.all([
    getDashboardStats(),
    getRecentScans(),
    getWeeklyScanChart(),
  ]);

  const { totalProducts, totalBatches, totalCodes, usedCodes } = stats;
  const scanPercentage = totalCodes > 0 ? ((usedCodes / totalCodes) * 100).toFixed(1) : '0.0';

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Dashboard Overview</h1>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        <DashboardStatCard 
          title="Total Produk"
          icon={<Package className="h-4 w-4 text-muted-foreground" />}
          value={totalProducts}
        />
        <DashboardStatCard 
          title="Total Batch"
          icon={<Factory className="h-4 w-4 text-muted-foreground" />}
          value={totalBatches}
        />
        <DashboardStatCard 
          title="Total Kode"
          icon={<Key className="h-4 w-4 text-muted-foreground" />}
          value={totalCodes}
          subtitle={`Dari ${totalBatches} batch aktif`}
        />
        <DashboardStatCard 
          title="Diverifikasi"
          icon={<Smartphone className="h-4 w-4 text-brand-primary" />}
          value={usedCodes}
          valueColorClass="text-brand-primary"
          subtitle={
            <>
              <TrendingUp className="w-3 h-3 mr-1 text-brand-primary shrink-0" />
              {scanPercentage}% dari total
            </>
          }
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle>Grafik Scan 7 Hari Terakhir</CardTitle>
          </CardHeader>
          <CardContent>
            <DashboardChart data={chartData} />
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Scan Terbaru</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentScans.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-4">Belum ada data scan.</p>
              )}
              {recentScans.map((code) => (
                <div key={code.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium text-sm">{code.code}</p>
                    <p className="text-xs text-muted-foreground">
                      {code.lastScannedAt ? new Date(code.lastScannedAt).toLocaleDateString('id-ID') : '-'}
                    </p>
                  </div>
                  <div className="bg-amber-100 text-amber-700 px-2 py-1 rounded text-xs font-medium">
                    Re-scan ({code.scanCount}x)
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
