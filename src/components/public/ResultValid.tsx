import { VerifyResult } from '@/types';
import { CheckCircle2, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CopyButton } from '@/components/ui/CopyButton';
import { ProductCard } from './ProductCard';
import { ProductionInfo } from './ProductionInfo';
import { ScanHistory } from './ScanHistory';

interface ResultValidProps {
  result: VerifyResult;
}

export function ResultValid({ result }: ResultValidProps) {
  const { code, batch, product } = result;

  if (!code || !batch || !product) return null;

  return (
    <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center space-x-2 bg-brand-surface/80 text-brand-primary rounded-full px-4 py-1.5 mb-6 shadow-sm border border-brand-light/20">
          <CheckCircle2 className="w-4 h-4" />
          <span className="text-sm font-semibold uppercase tracking-widest">Produk Asli Terverifikasi</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Produk Anda <span className="text-brand-primary">100% Asli</span>
        </h1>
        
        <div className="inline-flex items-center gap-2 bg-brand-background border border-brand-light/30 text-brand-primary font-mono px-4 py-2 rounded-lg text-lg tracking-wider">
          <span>{code.code}</span>
          <CopyButton text={code.code} />
        </div>
      </div>

      <ProductCard product={product} />
      <ProductionInfo batch={batch} />
      <ScanHistory code={code} variant="valid" />

      <div className="mt-12 text-center">
        <Link href="/">
          <Button variant="outline" className="text-foreground hover:bg-brand-surface/50 border-border">
            <ChevronLeft className="w-4 h-4 mr-2" />
            Verifikasi Kode Lain
          </Button>
        </Link>
      </div>
    </div>
  );
}
