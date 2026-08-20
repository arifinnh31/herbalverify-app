import { VerifyResult } from '@/types';
import { AlertTriangle, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CopyButton } from '@/components/ui/CopyButton';
import { ProductCard } from './ProductCard';
import { ProductionInfo } from './ProductionInfo';
import { ScanHistory } from './ScanHistory';

interface ResultUsedProps {
  result: VerifyResult;
}

export function ResultUsed({ result }: ResultUsedProps) {
  const { code, batch, product } = result;

  if (!code || !batch || !product) return null;

  return (
    <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center space-x-2 bg-amber-100 text-amber-700 rounded-full px-4 py-1.5 mb-6 shadow-sm border border-amber-200">
          <AlertTriangle className="w-4 h-4" />
          <span className="text-sm font-semibold uppercase tracking-widest leading-none">Perhatian: Kode Sudah Diverifikasi</span>
        </div>
        
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Kode Valid, Tapi Telah <span className="text-amber-600">Terpakai</span>
        </h1>
        
        <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 font-mono px-4 py-2 rounded-lg text-lg tracking-wider">
          <span>{code.code}</span>
          <CopyButton text={code.code} />
        </div>
      </div>

      <ScanHistory code={code} variant="used" />
      <ProductCard product={product} variant="warning" />
      <ProductionInfo batch={batch} />

      <div className="mt-12 flex flex-col sm:flex-row justify-center items-center gap-4">
        <Button className="w-full sm:w-auto bg-amber-600 hover:bg-amber-700 text-white shadow-md">
          📞 Hubungi Customer Service
        </Button>
        <Link href="/" className="w-full sm:w-auto">
          <Button variant="outline" className="w-full text-foreground hover:bg-muted border-border">
            <ChevronLeft className="w-4 h-4 mr-2" />
            Kembali
          </Button>
        </Link>
      </div>
    </div>
  );
}
