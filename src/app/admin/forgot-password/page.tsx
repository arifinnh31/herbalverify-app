'use client';

import { useState, useTransition } from 'react';
import { Leaf, Mail, Loader2, CheckCircle2, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { resetPasswordAction } from '@/actions/auth';

export default function ForgotPasswordPage() {
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (formData: FormData) => {
    setError('');
    setSuccess('');
    const email = formData.get('email') as string;

    startTransition(async () => {
      const result = await resetPasswordAction(email);
      if (result?.error) {
        setError(result.error);
      }
      if (result?.success) {
        setSuccess(result.success);
      }
    });
  };

  return (
    <div className="min-h-screen bg-brand-background/30 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="flex justify-center mb-8">
          <div className="flex flex-col items-center">
            <div className="bg-brand-primary p-2 rounded-xl mb-3">
              <Leaf className="h-8 w-8 text-brand-surface" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">HerbalVerify Admin</h1>
          </div>
        </div>

        <Card className="border-border shadow-lg">
          <CardContent className="pt-8 px-8 pb-8">
            <div className="flex items-center gap-2 mb-2 text-brand-primary font-semibold text-lg">
              <Mail className="w-5 h-5" />
              <h2>Lupa Password</h2>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              Masukkan email Anda. Kami akan mengirimkan link untuk reset password.
            </p>
            
            {error && (
              <div className="p-3 mb-6 bg-red-50 border border-red-200 text-red-600 text-sm rounded-md">
                {error}
              </div>
            )}

            {success && (
              <div className="p-3 mb-6 bg-green-50 border border-green-200 text-green-700 text-sm rounded-md flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{success}</span>
              </div>
            )}

            <form action={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  name="email"
                  type="email" 
                  placeholder="email@anda.com" 
                  required
                  disabled={isPending}
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-brand-primary hover:bg-brand-primary/90"
                disabled={isPending}
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Mengirim...
                  </>
                ) : (
                  'Kirim Link Reset'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="mt-8 text-center">
          <Link href="/admin/login" className="text-muted-foreground hover:text-brand-primary text-sm flex items-center justify-center gap-2 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Login
          </Link>
        </div>
      </div>
    </div>
  );
}
