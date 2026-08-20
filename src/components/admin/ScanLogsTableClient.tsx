'use client';

import { useState } from 'react';
import { Download, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AdminCard } from '@/components/admin/AdminCard';
import { AdminSearchInput } from '@/components/admin/AdminSearchInput';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface ScanLogItem {
  id: string;
  scannedAt: Date;
  ipAddress: string | null;
  userAgent: string | null;
  code: {
    code: string;
    scanCount: number;
  };
}

interface ScanLogsTableClientProps {
  scanLogs: ScanLogItem[];
  anomalyCount?: number;
}

export function ScanLogsTableClient({ scanLogs, anomalyCount = 0 }: ScanLogsTableClientProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = scanLogs.filter(
    (l) =>
      l.code.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (l.ipAddress && l.ipAddress.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleExportCsv = () => {
    if (filtered.length === 0) return;
    const header = 'No,Waktu Scan,Kode Unik,Total Scan Kode,IP Address,User Agent\n';
    const rows = filtered
      .map(
        (l, i) =>
          `${i + 1},"${new Date(l.scannedAt).toLocaleString('id-ID')}","${l.code.code}",${l.code.scanCount},"${l.ipAddress || '-'}","${(l.userAgent || '-').replace(/"/g, '""')}"`
      )
      .join('\n');

    const bom = '\uFEFF';
    const blob = new Blob([bom + header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `audit-scan-logs-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AdminCard>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full sm:w-auto">
          <div className="w-full sm:w-80">
            <AdminSearchInput placeholder="Cari kode atau IP..." value={searchTerm} onChange={setSearchTerm} />
          </div>
          {anomalyCount > 0 && (
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 border border-amber-200 px-3 py-1.5 text-xs font-semibold text-amber-800">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              {anomalyCount} Kode Terdeteksi Duplikasi
            </span>
          )}
        </div>
        {filtered.length > 0 && (
          <Button variant="outline" size="sm" onClick={handleExportCsv} className="text-xs h-9">
            <Download className="w-3.5 h-3.5 mr-1.5" />
            Download CSV Audit
          </Button>
        )}
      </div>

      <div className="rounded-md border overflow-x-auto max-w-full block">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>Waktu Scan</TableHead>
              <TableHead>Kode Unik</TableHead>
              <TableHead>Status / Anomali</TableHead>
              <TableHead>IP Address</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                  {searchTerm ? 'Tidak ada log yang cocok.' : 'Belum ada riwayat scan.'}
                </TableCell>
              </TableRow>
            )}
            {filtered.map((log) => {
              const isAnomaly = log.code.scanCount > 1;
              return (
                <TableRow key={log.id} className={isAnomaly ? 'bg-amber-50/40 hover:bg-amber-50/70' : ''}>
                  <TableCell className="text-xs">{new Date(log.scannedAt).toLocaleString('id-ID')}</TableCell>
                  <TableCell className="font-mono font-medium text-xs">{log.code.code}</TableCell>
                  <TableCell>
                    {isAnomaly ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                        <AlertTriangle className="w-3 h-3 text-amber-600" />
                        Scan ke-{log.code.scanCount} (Duplikasi)
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                        Scan Pertama (Normal)
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">{log.ipAddress || '-'}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </AdminCard>
  );
}
