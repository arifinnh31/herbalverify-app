'use client';

import { useState, useEffect, useTransition } from 'react';
import { Download, Loader2, Trash2, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AdminCard } from '@/components/admin/AdminCard';
import { DeleteConfirmModal } from '@/components/admin/DeleteConfirmModal';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { CopyButton } from '@/components/ui/CopyButton';
import { getCodes, deleteCode } from '@/actions/codes';

interface Code {
  id: string;
  code: string;
  isScanned: boolean;
  scanCount: number;
  createdAt: Date;
}

interface Batch {
  id: string;
  batchNumber: string;
  _count: { codes: number };
}

type StatusFilter = 'all' | 'available' | 'used';

export function CodesPageClient({ batches }: { batches: Batch[] }) {
  const [selectedBatchId, setSelectedBatchId] = useState<string>('');
  const [codes, setCodes] = useState<Code[]>([]);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [isLoading, setIsLoading] = useState(false);
  const [isDownloadingCsv, setIsDownloadingCsv] = useState(false);
  const [isDownloadingQr, setIsDownloadingQr] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Code | null>(null);
  const [isPending, startTransition] = useTransition();

  // Fetch kode saat batch berubah
  useEffect(() => {
    if (!selectedBatchId) {
      setCodes([]);
      return;
    }
    setIsLoading(true);
    getCodes(selectedBatchId).then((data) => {
      setCodes(data);
      setIsLoading(false);
    });
  }, [selectedBatchId]);

  // Auto-select batch pertama jika ada
  useEffect(() => {
    if (batches.length > 0 && !selectedBatchId) {
      setSelectedBatchId(batches[0].id);
    }
  }, [batches]);

  const selectedBatch = batches.find((b) => b.id === selectedBatchId);

  // Filter berdasarkan status tab
  const filteredCodes = codes.filter((c) => {
    if (statusFilter === 'available') return !c.isScanned;
    if (statusFilter === 'used') return c.isScanned;
    return true;
  });

  const availableCount = codes.filter((c) => !c.isScanned).length;
  const usedCount = codes.filter((c) => c.isScanned).length;

  const handleDownloadCsv = () => {
    if (filteredCodes.length === 0) return;
    setIsDownloadingCsv(true);
    try {
      const batchLabel = selectedBatch?.batchNumber || 'semua';
      const header = 'No,Kode Unik,Status,Jumlah Scan,Dibuat Pada\n';
      const rows = filteredCodes
        .map(
          (code, idx) =>
            `${idx + 1},${code.code},${code.isScanned ? 'Digunakan' : 'Tersedia'},${code.scanCount},${new Date(code.createdAt).toLocaleDateString('id-ID')}`
        )
        .join('\n');

      const bom = '\uFEFF';
      const blob = new Blob([bom + header + rows], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `kode-${batchLabel}-${statusFilter}-${new Date().toISOString().slice(0, 10)}.csv`;
      link.click();
      URL.revokeObjectURL(url);
    } finally {
      setIsDownloadingCsv(false);
    }
  };

  const handleDownloadQrZip = async () => {
    if (filteredCodes.length === 0) return;
    setIsDownloadingQr(true);
    try {
      const [QRCode, JSZip] = await Promise.all([import('qrcode'), import('jszip')]);
      const zip = new JSZip.default();
      const verifyBaseUrl = `${window.location.origin}/v/`;

      for (const code of filteredCodes) {
        const qrDataUrl = await QRCode.toDataURL(verifyBaseUrl + code.code, {
          width: 400,
          margin: 2,
          color: { dark: '#000000', light: '#FFFFFF' },
        });
        const base64Data = qrDataUrl.split(',')[1];
        zip.file(`${code.code}.png`, base64Data, { base64: true });
      }

      const batchLabel = selectedBatch?.batchNumber || 'semua';
      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `qr-${batchLabel}-${new Date().toISOString().slice(0, 10)}.zip`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Error generating QR ZIP:', err);
    } finally {
      setIsDownloadingQr(false);
    }
  };

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return;
    startTransition(async () => {
      await deleteCode(deleteTarget.id);
      setCodes((prev) => prev.filter((c) => c.id !== deleteTarget.id));
      setDeleteTarget(null);
    });
  };

  return (
    <>
      <AdminCard className="col-span-1 lg:col-span-2">
        <div className="flex flex-col gap-4 mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h2 className="font-semibold text-lg">Kode yang Sudah Di-generate</h2>
            {filteredCodes.length > 0 && (
              <div className="flex gap-2">
                <Button variant="outline" className="text-xs h-8" onClick={handleDownloadCsv} disabled={isDownloadingCsv}>
                  {isDownloadingCsv ? <Loader2 className="w-3 h-3 mr-1 animate-spin" /> : <Download className="w-3 h-3 mr-1" />}
                  CSV
                </Button>
                <Button variant="outline" className="text-xs h-8" onClick={handleDownloadQrZip} disabled={isDownloadingQr}>
                  {isDownloadingQr ? <Loader2 className="w-3 h-3 mr-1 animate-spin" /> : <Download className="w-3 h-3 mr-1" />}
                  {isDownloadingQr ? 'Membuat...' : 'QR (ZIP)'}
                </Button>
              </div>
            )}
          </div>

          {/* Batch filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground shrink-0" />
            <select
              value={selectedBatchId}
              onChange={(e) => setSelectedBatchId(e.target.value)}
              className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              {batches.length === 0 && <option value="">Belum ada batch</option>}
              {batches.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.batchNumber} ({b._count.codes} kode)
                </option>
              ))}
            </select>
          </div>

          {/* Filter Status Tabs */}
          {codes.length > 0 && (
            <div className="flex gap-1.5 p-1 bg-muted/60 rounded-lg w-fit text-xs font-medium">
              <button
                type="button"
                onClick={() => setStatusFilter('all')}
                className={`px-3 py-1 rounded-md transition-colors ${
                  statusFilter === 'all'
                    ? 'bg-white shadow-xs text-foreground font-semibold'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Semua ({codes.length})
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter('available')}
                className={`px-3 py-1 rounded-md transition-colors ${
                  statusFilter === 'available'
                    ? 'bg-white shadow-xs text-green-700 font-semibold'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Tersedia ({availableCount})
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter('used')}
                className={`px-3 py-1 rounded-md transition-colors ${
                  statusFilter === 'used'
                    ? 'bg-white shadow-xs text-amber-700 font-semibold'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Digunakan ({usedCount})
              </button>
            </div>
          )}
        </div>

        {/* Tabel */}
        <div className="rounded-md border overflow-x-auto max-w-full block">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="w-[50px]">#</TableHead>
                <TableHead>Kode Unik</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-[60px] text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-8">
                    <Loader2 className="w-5 h-5 animate-spin mx-auto text-muted-foreground" />
                  </TableCell>
                </TableRow>
              ) : filteredCodes.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                    {selectedBatchId ? 'Tidak ada kode pada filter ini.' : 'Pilih batch untuk melihat kode.'}
                  </TableCell>
                </TableRow>
              ) : (
                filteredCodes.map((code, idx) => (
                  <TableRow key={code.id}>
                    <TableCell className="text-muted-foreground">{idx + 1}</TableCell>
                    <TableCell className="font-mono">
                      <div className="flex items-center gap-1.5">
                        <span>{code.code}</span>
                        <CopyButton text={code.code} />
                      </div>
                    </TableCell>
                    <TableCell>
                      {code.isScanned ? (
                        <span className="inline-flex items-center rounded-full bg-amber-50 px-2 py-1 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-600/20">
                          Digunakan ({code.scanCount}x)
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                          Tersedia
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-muted-foreground hover:text-red-600"
                        onClick={() => setDeleteTarget(code)}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {/* Info total */}
        {filteredCodes.length > 0 && (
          <p className="text-xs text-muted-foreground mt-3">
            Menampilkan {filteredCodes.length} dari {codes.length} kode batch <span className="font-medium">{selectedBatch?.batchNumber}</span>
            {' • '}CSV dan QR ZIP hanya mengunduh data yang terfilter saat ini.
          </p>
        )}
      </AdminCard>

      <DeleteConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        isPending={isPending}
        title="Hapus Kode"
        itemName={deleteTarget?.code}
        description="Kode ini dan semua log scan terkait akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan."
      />
    </>
  );
}
