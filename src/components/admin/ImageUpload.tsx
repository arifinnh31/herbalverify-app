'use client';

import { useState, useRef, useTransition } from 'react';
import { Upload, X, Loader2, ImageIcon, CheckCircle2 } from 'lucide-react';
import imageCompression from 'browser-image-compression';
import { uploadProductImage } from '@/actions/upload';

interface ImageUploadProps {
  currentImageUrl?: string | null;
  onImageUploaded: (url: string) => void;
  onImageRemoved: () => void;
}

export function ImageUpload({ currentImageUrl, onImageUploaded, onImageRemoved }: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(currentImageUrl || null);
  const [status, setStatus] = useState<'idle' | 'compressing' | 'uploading' | 'done' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [fileInfo, setFileInfo] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validasi sisi client
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      setErrorMsg('Format tidak didukung. Gunakan JPG, PNG, atau WebP.');
      setStatus('error');
      return;
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB max input (akan dikompres)
      setErrorMsg('File terlalu besar. Maksimal 10MB sebelum kompresi.');
      setStatus('error');
      return;
    }

    setErrorMsg('');
    setStatus('compressing');

    try {
      // Fase 1: Kompresi client-side
      const compressed = await imageCompression(file, {
        maxSizeMB: 0.5,          // Kompres output maks 500KB
        maxWidthOrHeight: 800,    // Resize maks 800px
        useWebWorker: true,
        fileType: 'image/webp',   // Konversi ke WebP untuk ukuran optimal
        initialQuality: 0.82,
      });

      const originalKB = (file.size / 1024).toFixed(0);
      const compressedKB = (compressed.size / 1024).toFixed(0);
      setFileInfo(`${originalKB}KB → ${compressedKB}KB (WebP)`);

      // Tampilkan preview lokal
      const localPreview = URL.createObjectURL(compressed);
      setPreview(localPreview);

      // Fase 2: Upload ke Supabase Storage
      setStatus('uploading');
      const formData = new FormData();
      formData.append('file', compressed, compressed.name.replace(/\.[^.]+$/, '.webp'));
      
      const result = await uploadProductImage(formData);

      if (result.error) {
        setErrorMsg(result.error);
        setStatus('error');
        setPreview(null);
        URL.revokeObjectURL(localPreview);
        return;
      }

      URL.revokeObjectURL(localPreview);
      setPreview(result.url!);
      onImageUploaded(result.url!);
      setStatus('done');
    } catch (err) {
      console.error('Upload error:', err);
      setErrorMsg('Terjadi kesalahan saat memproses gambar.');
      setStatus('error');
    }
  };

  const handleRemove = () => {
    setPreview(null);
    setStatus('idle');
    setFileInfo('');
    setErrorMsg('');
    onImageRemoved();
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="space-y-3">
      {preview ? (
        // Preview gambar
        <div>
          <div className="relative group w-full max-w-xs aspect-square rounded-xl overflow-visible">
            <div className="w-full h-full rounded-xl overflow-hidden border-2 border-border bg-muted">
              <img src={preview} alt="Preview" className="w-full h-full object-cover" />
            </div>
            <button
              type="button"
              onClick={handleRemove}
              className="absolute -top-2 -right-2 w-7 h-7 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-600 transition-colors opacity-0 group-hover:opacity-100 z-10"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          {status === 'done' && (
            <div className="flex items-center gap-1.5 mt-2 text-xs text-green-600">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Upload berhasil</span>
              {fileInfo && <span className="text-muted-foreground">• {fileInfo}</span>}
            </div>
          )}
        </div>
      ) : (
        // Upload area
        <label className="border-2 border-dashed border-border rounded-xl p-8 flex flex-col items-center justify-center text-center bg-muted/20 hover:bg-muted/40 hover:border-brand-primary/40 transition-all cursor-pointer group">
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="hidden"
            disabled={status === 'compressing' || status === 'uploading'}
          />

          {status === 'compressing' ? (
            <>
              <Loader2 className="w-8 h-8 text-brand-primary animate-spin mb-3" />
              <p className="font-medium text-sm">Mengompres gambar...</p>
              <p className="text-xs text-muted-foreground mt-1">Konversi ke WebP untuk ukuran optimal</p>
            </>
          ) : status === 'uploading' ? (
            <>
              <Loader2 className="w-8 h-8 text-brand-primary animate-spin mb-3" />
              <p className="font-medium text-sm">Mengunggah ke server...</p>
              {fileInfo && <p className="text-xs text-muted-foreground mt-1">{fileInfo}</p>}
            </>
          ) : (
            <>
              <div className="p-3 bg-white rounded-full shadow-sm mb-4 group-hover:scale-105 transition-transform">
                <Upload className="w-6 h-6 text-brand-primary" />
              </div>
              <p className="font-medium text-sm mb-1">Klik atau drag gambar ke sini</p>
              <p className="text-xs text-muted-foreground">JPG, PNG, atau WebP • Maks 10MB</p>
              <p className="text-xs text-muted-foreground mt-0.5">Otomatis dikompres ke WebP (maks 500KB)</p>
            </>
          )}
        </label>
      )}

      {errorMsg && (
        <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{errorMsg}</p>
      )}
    </div>
  );
}
