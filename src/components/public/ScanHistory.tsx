import { Code } from '@/types';
import { Clock, Info } from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

interface ScanHistoryProps {
  code: Code;
  variant: 'valid' | 'used';
}

export function ScanHistory({ code, variant }: ScanHistoryProps) {
  const formatDate = (date: Date) => {
    return format(new Date(date), "dd MMMM yyyy, HH:mm 'WIB'", { locale: id });
  };

  const isUsed = variant === 'used';

  return (
    <div className={`mt-6 border ${isUsed ? 'border-amber-200 bg-amber-50' : 'border-border bg-brand-background/50'} rounded-xl shadow-sm p-6`}>
      <div className="flex items-start gap-4">
        <div className={`p-2 rounded-full mt-1 ${isUsed ? 'bg-amber-100 text-amber-600' : 'bg-brand-surface text-brand-primary'}`}>
          {isUsed ? <Info className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
        </div>
        
        <div className="flex-1">
          <h3 className={`font-bold mb-2 ${isUsed ? 'text-amber-800' : 'text-foreground'}`}>
            {isUsed ? 'PERINGATAN' : 'RIWAYAT SCAN'}
          </h3>
          
          {isUsed ? (
            <div className="space-y-4 text-amber-900/80 text-sm">
              <p>
                Kode ini <span className="font-semibold text-amber-800">sudah pernah di-scan</span> sebelumnya.
              </p>
              
              <div className="bg-white/60 rounded-md p-3 border border-amber-200 text-amber-800">
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-xs opacity-80 uppercase tracking-widest font-semibold flex items-center">Scan Pertama</div>
                  <div className="font-medium">{code.firstScannedAt ? formatDate(code.firstScannedAt) : '-'}</div>
                  
                  <div className="text-xs opacity-80 uppercase tracking-widest font-semibold mt-2">Total Scan</div>
                  <div className="font-medium mt-2">{code.scanCount} kali</div>
                </div>
              </div>
              
              <p>
                Jika ini adalah scan PERTAMA Anda, waspada kemungkinan produk bekas atau tiruan. Segera hubungi customer service kami untuk konfirmasi lebih lanjut.
              </p>
            </div>
          ) : (
            <div className="text-sm text-foreground/80 space-y-4">
              <p>
                Ini adalah <span className="font-bold text-brand-primary">scan PERTAMA</span> untuk kode ini. Selamat, produk Anda terjamin keasliannya dari produsen resmi.
              </p>
              
              <div className="flex items-center text-xs font-mono bg-white p-2 rounded border border-border inline-flex">
                <Clock className="w-3 h-3 mr-2 text-brand-light" /> 
                Waktu verifikasi: {formatDate(new Date())}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
