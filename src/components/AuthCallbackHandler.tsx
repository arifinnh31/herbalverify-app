'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserClient } from '@supabase/ssr';

export function AuthCallbackHandler() {
  const router = useRouter();

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || !hash.includes('access_token')) return;

    // Parse token dari URL fragment
    const params = new URLSearchParams(hash.substring(1));
    const accessToken = params.get('access_token');
    const refreshToken = params.get('refresh_token');
    const type = params.get('type');

    if (!accessToken || !refreshToken) return;

    const supabase = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    supabase.auth.setSession({
      access_token: accessToken,
      refresh_token: refreshToken,
    }).then(({ error }) => {
      if (error) {
        console.error('Auth callback error:', error);
        router.push('/admin/login');
        return;
      }

      // Bersihkan hash dari URL
      window.history.replaceState(null, '', window.location.pathname);

      // Redirect berdasarkan tipe
      if (type === 'invite' || type === 'recovery') {
        router.push('/admin/set-password');
      } else {
        router.push('/admin');
      }
    });
  }, [router]);

  return null;
}
