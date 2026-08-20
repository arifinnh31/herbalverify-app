import { VerifyResult } from '@/types';
import { XCircle, RefreshCcw } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface ResultInvalidProps {
  result: VerifyResult;
  codeString: string;
}

export function ResultInvalid({ result, codeString }: ResultInvalidProps) {
  return (
    <div className="max-w-2xl mx-auto py-16 px-4 sm:px-6 lg:px-8 text-center animate-in fade-in zoom-in-95 duration-500">
      <div className="flex flex-row items-center justify-center gap-4 mb-8">
        <div className="flex items-center justify-center w-20 h-20 bg-red-100 text-red-600 rounded-full shadow-sm border-4 border-white z-10">
          <XCircle className="w-10 h-10" />
        </div>
        
        <div className="flex items-center justify-center bg-red-50 text-red-700 rounded-full px-5 py-2 shadow-sm border border-red-200">
          <span className="text-sm font-bold uppercase tracking-widest">Kode Tidak Ditemukan</span>
        </div>
      </div>
      
      <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
        Hati-hati Produk <span className="text-red-600">Palsu!</span>
      </h1>
      
      <p className="text-lg text-muted-foreground mb-8">
        Kode <span className="font-mono font-bold text-foreground">{codeString}</span> TIDAK terdaftar dalam sistem kami.
      </p>

      <div className="bg-red-50 border border-red-100 rounded-xl p-6 md:p-8 text-left inline-block mb-12 shadow-sm w-full mx-auto max-w-lg">
        <h3 className="font-bold text-red-800 mb-4 flex items-center text-lg">
          <XCircle className="w-5 h-5 mr-2" /> Peringatan Keamanan
        </h3>
        <p className="text-red-900/80 mb-4 text-sm leading-relaxed">
          Kemungkinan penyebab kode Anda tidak terdaftar:
        </p>
        <ul className="space-y-3">
          {[
            'Produk yang Anda beli terindikasi palsu atau tiruan.',
            'Salah pengetikan saat memasukkan karakter dari kemasan.',
            'Kode rusak atau tidak terbaca dengan baik.'
          ].map((reason, i) => (
            <li key={i} className="flex gap-3 text-red-900/80 text-sm">
              <span className="text-red-500 font-bold">•</span>
              <span className="leading-tight">{reason}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
        <Button variant="destructive" className="w-full sm:w-auto shadow-md py-6 text-base">
          📞 Lapor Customer Service
        </Button>
        <Link href="/" className="w-full sm:w-auto">
          <Button variant="outline" className="w-full py-6 text-base text-foreground hover:bg-muted border-border">
            <RefreshCcw className="w-4 h-4 mr-2" />
            Coba Kode Lain
          </Button>
        </Link>
      </div>
    </div>
  );
}
