'use client';

import { useState, useTransition } from 'react';
import { Leaf, Lock, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { loginAction } from '@/actions/auth';

export default function AdminLogin() {
  const [error, setError] = useState('');
  const [isPending, startTransition] = useTransition();

  const handleLogin = (formData: FormData) => {
    setError('');
    startTransition(async () => {
      const result = await loginAction(formData);
      if (result?.error) {
        setError(result.error);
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
            <div className="flex items-center gap-2 mb-6 text-brand-primary font-semibold text-lg">
              <Lock className="w-5 h-5" />
              <h2>Masuk ke Dashboard</h2>
            </div>
            
            {error && (
              <div className="p-3 mb-6 bg-red-50 border border-red-200 text-red-600 text-sm rounded-md">
                {error}
              </div>
            )}

            <form action={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  name="email"
                  type="email" 
                  placeholder="admin@herbalverify.com" 
                  required
                  disabled={isPending}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input 
                  id="password" 
                  name="password"
                  type="password" 
                  placeholder="••••••••" 
                  required
                  disabled={isPending}
                />
              </div>

              <div className="flex justify-end">
                <Link href="/admin/forgot-password" className="text-xs text-muted-foreground hover:text-brand-primary transition-colors">
                  Lupa password?
                </Link>
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-brand-primary hover:bg-brand-primary/90"
                disabled={isPending}
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Memproses...
                  </>
                ) : (
                  'Masuk'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="mt-8 text-center">
          <Link href="/" className="text-muted-foreground hover:text-brand-primary text-sm flex items-center justify-center gap-2 transition-colors">
            ◀ Kembali ke Halaman Utama
          </Link>
        </div>
      </div>
    </div>
  );
}
