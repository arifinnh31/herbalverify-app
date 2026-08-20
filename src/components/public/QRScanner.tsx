'use client';

import { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { AlertCircle, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';

// --- NUCLEAR HARDWARE SHUTDOWN REGISTRY ---
// Solusi arsitektur: Mencegat stream hardware dan menghitung referensi komponen aktif
let activeHardwareStreams: MediaStream[] = [];
let activeScannerCount = 0;

if (typeof navigator !== 'undefined' && navigator.mediaDevices) {
  if (!(navigator.mediaDevices as any)._isPatched) {
    const originalGetUserMedia = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
    navigator.mediaDevices.getUserMedia = async (constraints) => {
      const stream = await originalGetUserMedia(constraints);
      
      // PEMBANTAIAN DI PINTU KEDATANGAN:
      // Jika stream hardware baru selesai dimuat/diberikan oleh OS, TETAPI user sudah menutup layarnya
      // (activeScannerCount = 0), kita langsung penggal aliran tersebut di pintu kedatangan!
      if (activeScannerCount <= 0) {
        stream.getTracks().forEach(track => {
          track.stop();
          track.enabled = false;
        });
        return stream; // Kembalikan stream mati
      }

      activeHardwareStreams.push(stream);
      return stream;
    };
    (navigator.mediaDevices as any)._isPatched = true;
  }
}

const forceKillCameraHardware = () => {
  activeHardwareStreams.forEach(stream => {
    stream.getTracks().forEach(track => {
      track.stop(); // Secara instan mematikan lampu dan akses hardware!
      track.enabled = false;
    });
  });
  activeHardwareStreams = [];
};
// ------------------------------------------

interface QRScannerProps {
  onScanSuccess: (decodedText: string) => void;
}

export function QRScanner({ onScanSuccess }: QRScannerProps) {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const scannerRef = useRef<Html5Qrcode | null>(null);

  useEffect(() => {
    activeScannerCount++;
    const scanner = new Html5Qrcode("reader");
    scannerRef.current = scanner;
    let isUnmounted = false;

    const startScanning = async () => {
      try {
        await scanner.start(
          { facingMode: "environment" },
          { fps: 10, qrbox: { width: 250, height: 250 }, aspectRatio: 1 },
          (decodedText) => {
            let extractedCode = decodedText;
            if (decodedText.includes('/v/')) {
              const parts = decodedText.split('/v/');
              extractedCode = parts[parts.length - 1];
            }
            onScanSuccess(extractedCode);
          },
          () => {}
        );

        if (isUnmounted) {
          if (scanner.isScanning) scanner.stop().catch(() => {});
          return;
        }

        setHasPermission(true);
        setIsScanning(true);
      } catch (err) {
        if (isUnmounted) return;
        console.error("Camera start error: ", err);
        setHasPermission(false);
      }
    };

    const timeout = setTimeout(() => {
      if (!isUnmounted) startScanning();
    }, 100);

    return () => {
      activeScannerCount--;
      isUnmounted = true;
      clearTimeout(timeout);
      
      const activeScanner = scannerRef.current;
      if (activeScanner) {
        try {
          if (activeScanner.isScanning) {
            activeScanner.stop().catch(() => {});
          }
          activeScanner.clear();
        } catch (e) {}
      }

      // PRAKTIK TERBAIK UNTUK REACT STRICT MODE:
      // Eksekusi pemusnahan paksa jika komponen BERHENTI untuk selamanya (bukan sekadar rerender).
      // Menggunakan penundaan untuk memastikan ghost-stream yang tiba terlambat juga tertangkap.
      setTimeout(() => {
        if (activeScannerCount <= 0) {
          activeHardwareStreams.forEach(stream => {
            stream.getTracks().forEach(track => {
              track.stop();
              track.enabled = false;
            });
          });
          activeHardwareStreams = [];
        }
      }, 500);
    };
  }, [onScanSuccess]);

  return (
    <div className="w-full flex flex-col items-center">
      <div className="w-full relative overflow-hidden rounded-xl border border-border shadow-sm bg-black/5 min-h-[250px]">
        {/* The target for Html5Qrcode. Must remain empty in React to prevent DOM reconciliation errors */}
        <div id="reader" className="w-full h-full min-h-[250px]"></div>

        {/* React managed overlay, rendered as a sibling to avoid clashes */}
        {!isScanning && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-background z-10 p-6">
            <Camera className="w-10 h-10 text-muted-foreground/50 mb-4 animate-pulse" />
            {hasPermission === false ? (
              <>
                <p className="text-sm font-medium text-destructive text-center mb-4">
                  Akses kamera ditolak. Mohon izinkan kamera pada browser Anda.
                </p>
                <Button 
                  onClick={() => window.location.reload()} 
                  variant="outline"
                >
                  Muat Ulang Halaman
                </Button>
              </>
            ) : (
              <p className="text-sm font-medium text-muted-foreground text-center">
                Meminta akses kamera...
              </p>
            )}
          </div>
        )}
      </div>
      <div className="mt-4 flex items-start gap-2 text-xs text-muted-foreground bg-muted/50 p-3 rounded-lg w-full">
        <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-brand-primary" />
        <p>Arahkan kamera ke QR Code pada kemasan produk. Jaga jarak sekitar 10-15cm dengan pencahayaan yang cukup.</p>
      </div>
      <style dangerouslySetInnerHTML={{
        __html: `
        #reader video {
          border-radius: 12px;
          object-fit: cover;
          width: 100% !important;
        }
      `}} />
    </div>
  );
}
