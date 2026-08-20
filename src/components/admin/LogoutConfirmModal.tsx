'use client';

import { useTransition } from 'react';
import { LogOut, Loader2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { logoutAction } from '@/actions/auth';

interface LogoutConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LogoutConfirmModal({ isOpen, onClose }: LogoutConfirmModalProps) {
  const [isPending, startTransition] = useTransition();

  if (!isOpen) return null;

  const handleLogout = () => {
    startTransition(async () => {
      await logoutAction();
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={!isPending ? onClose : undefined}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl border border-border w-full max-w-sm mx-4 p-0 animate-in fade-in zoom-in-95 duration-200">
        {/* Close button */}
        <button
          onClick={onClose}
          disabled={isPending}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Icon */}
        <div className="flex justify-center pt-8 pb-4">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center">
            <LogOut className="w-8 h-8 text-amber-600" />
          </div>
        </div>

        {/* Content */}
        <div className="text-center px-8 pb-2">
          <h3 className="text-xl font-bold text-foreground mb-2">Keluar dari Admin?</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Anda akan keluar dari dashboard admin. Pastikan semua perubahan sudah tersimpan.
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-3 px-8 pb-8 pt-6">
          <Button
            variant="outline"
            className="flex-1"
            onClick={onClose}
            disabled={isPending}
          >
            Batal
          </Button>
          <Button
            className="flex-1 bg-amber-600 hover:bg-amber-700 text-white"
            onClick={handleLogout}
            disabled={isPending}
          >
            {isPending ? (
              <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Logging out...</>
            ) : (
              'Ya, Keluar'
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
