'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Camera, ArrowRight, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { QRScanner } from './QRScanner';

export function VerifyForm() {
  const [code, setCode] = useState('');
  const [scannerOpen, setScannerOpen] = useState(false);
  const router = useRouter();

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim()) {
      router.push(`/v/${code.toUpperCase()}`);
    }
  };


  const handleScanSuccess = (scannedCode: string) => {
    setScannerOpen(false);
    setCode(scannedCode);
    // Optional: Auto redirect after scan
    router.push(`/v/${scannedCode.toUpperCase()}`);
  };

  return (
    <Card className="shadow-xl border-border bg-white overflow-hidden max-w-xl mx-auto rounded-xl">
      <CardContent className="p-8">
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-2 font-bold text-lg text-brand-primary">
            <Search className="w-5 h-5" />
            <span>Verifikasi Kode Produk</span>
          </div>
        </div>
        <p className="text-center text-muted-foreground mb-6 text-sm">
          Ketik kode unik yang tertera pada kemasan produk Anda
        </p>
        
        <form onSubmit={handleVerify} className="space-y-4">
          <Input 
            placeholder="HRB-2026-XXXXXX" 
            value={code} 
            onChange={(e) => setCode(e.target.value)}
            className="text-center font-mono text-lg py-6 uppercase bg-brand-background tracking-wider"
          />
          <Button type="submit" className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white py-6 text-base shadow-md transition-all">
            Verifikasi Sekarang <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </form>

        <div className="flex items-center my-6">
          <div className="flex-1 border-t border-border"></div>
          <span className="mx-4 text-xs tracking-wider text-muted-foreground uppercase">atau</span>
          <div className="flex-1 border-t border-border"></div>
        </div>

        <Dialog open={scannerOpen} onOpenChange={setScannerOpen}>
          <DialogTrigger render={<Button variant="outline" className="w-full py-6 text-brand-primary border-brand-primary/20 hover:bg-brand-surface shadow-sm cursor-pointer" />}>
            <Camera className="mr-2 w-5 h-5" /> Scan QR Code
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-center font-bold text-xl text-brand-primary">Scan QR Code Produk</DialogTitle>
            </DialogHeader>
            <div className="flex items-center space-x-2 w-full pt-4">
              <QRScanner onScanSuccess={handleScanSuccess} />
            </div>
          </DialogContent>
        </Dialog>

        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
          <span>Gunakan tombol 📷 untuk scan QR Code langsung dari kemasan.</span>
        </div>
      </CardContent>
    </Card>
  );
}
