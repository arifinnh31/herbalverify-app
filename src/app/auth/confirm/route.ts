import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const token_hash = searchParams.get('token_hash');
  const type = searchParams.get('type');
  const next = searchParams.get('next') ?? '/admin';

  if (token_hash && type) {
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) => {
              request.cookies.set(name, value);
            });
          },
        },
      }
    );

    const { error } = await supabase.auth.verifyOtp({
      type: type as 'invite' | 'signup' | 'magiclink' | 'recovery' | 'email_change',
      token_hash,
    });

    if (!error) {
      const response = NextResponse.redirect(
        new URL(type === 'invite' || type === 'recovery' ? '/admin/set-password' : next, request.url)
      );

      // Set cookies pada response
      const supabaseForCookies = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
          cookies: {
            getAll() {
              return request.cookies.getAll();
            },
            setAll(cookiesToSet) {
              cookiesToSet.forEach(({ name, value, options }) => {
                response.cookies.set(name, value, options);
              });
            },
          },
        }
      );

      // Refresh session agar cookies di-set ke response
      await supabaseForCookies.auth.getUser();

      return response;
    }
  }

  // Jika gagal, redirect ke halaman error/login
  return NextResponse.redirect(new URL('/admin/login', request.url));
}
