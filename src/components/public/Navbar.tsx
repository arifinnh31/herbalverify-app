'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Leaf, Menu, LayoutDashboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { createBrowserClient } from '@supabase/ssr';

export function Navbar() {
  const pathname = usePathname();
  const [activeHash, setActiveHash] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Cek apakah user sudah login (client-side)
    const supabase = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsLoggedIn(!!session);
    });
  }, []);

  useEffect(() => {
    if (pathname !== '/') return;

    const handleScroll = () => {
      const verifikasiSec = document.getElementById('cara-verifikasi');
      const fiturSec = document.getElementById('fitur');
      
      const scrollY = window.scrollY;
      if (fiturSec && scrollY >= fiturSec.offsetTop - 200) {
        setActiveHash('#fitur');
      } else if (verifikasiSec && scrollY >= verifikasiSec.offsetTop - 200) {
        setActiveHash('#cara-verifikasi');
      } else {
        setActiveHash('');
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  const isNavActive = (path: string, hash: string = '') => {
    if (pathname !== path) return false;
    if (pathname === '/') {
      return activeHash === hash;
    }
    return true;
  };

  const adminLink = isLoggedIn
    ? { href: '/admin', label: 'Dashboard Admin', labelMobile: 'Dashboard Admin' }
    : { href: '/admin/login', label: 'Admin', labelMobile: 'Admin Login' };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center flex-wrap px-4 sm:px-6 lg:px-8">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <div className="bg-brand-primary p-1.5 rounded-lg">
            <Leaf className="h-5 w-5 text-brand-surface" />
          </div>
          <span className="font-bold text-xl text-brand-primary">HerbalVerify</span>
        </Link>
        <div className="hidden md:flex flex-1 items-center justify-end space-x-6 text-sm font-medium">
          <Link 
            href="/" 
            className={cn(
              "transition-colors hover:text-brand-primary",
              isNavActive('/', '') ? "text-brand-primary font-bold" : "text-foreground/80"
            )}
          >
            Beranda
          </Link>
          <Link 
            href="/#cara-verifikasi" 
            className={cn(
              "transition-colors hover:text-brand-primary",
              isNavActive('/', '#cara-verifikasi') ? "text-brand-primary font-bold" : "text-foreground/80"
            )}
          >
            Cara Verifikasi
          </Link>
          <Link 
            href="/#fitur" 
            className={cn(
              "transition-colors hover:text-brand-primary",
              isNavActive('/', '#fitur') ? "text-brand-primary font-bold" : "text-foreground/80"
            )}
          >
            Fitur
          </Link>
          <Link 
            href={adminLink.href}
            className={cn(
              "transition-colors hover:text-brand-primary inline-flex items-center gap-1.5",
              isLoggedIn ? "text-brand-primary font-semibold" : "text-foreground/80"
            )}
          >
            {isLoggedIn && <LayoutDashboard className="w-4 h-4" />}
            {adminLink.label}
          </Link>
        </div>

        <div className="flex md:hidden flex-1 justify-end">
          <Sheet>
            <SheetTrigger render={<Button variant="ghost" size="icon" />}>
              <Menu className="h-6 w-6 text-brand-primary" />
            </SheetTrigger>
            <SheetContent side="right" className="p-0 gap-0">
              <SheetHeader className="h-16 flex flex-row items-center px-6 border-b border-border justify-start shrink-0 m-0">
                <SheetTitle className="flex items-center gap-2 m-0 p-0">
                  <div className="bg-brand-primary p-1.5 rounded-lg">
                    <Leaf className="h-4 w-4 text-brand-surface" />
                  </div>
                  <span className="font-bold text-lg text-brand-primary">HerbalVerify</span>
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col mt-4 px-4 gap-2">
                <SheetClose nativeButton={false} render={
                  <Link href="/" className={cn(
                    "px-4 py-3 rounded-lg text-base font-medium transition-colors",
                    isNavActive('/', '') ? "bg-brand-surface text-brand-primary font-bold" : "hover:bg-brand-surface"
                  )} />
                }>
                  Beranda
                </SheetClose>
                <SheetClose nativeButton={false} render={
                  <Link href="/#cara-verifikasi" className={cn(
                    "px-4 py-3 rounded-lg text-base font-medium transition-colors",
                    isNavActive('/', '#cara-verifikasi') ? "bg-brand-surface text-brand-primary font-bold" : "hover:bg-brand-surface"
                  )} />
                }>
                  Cara Verifikasi
                </SheetClose>
                <SheetClose nativeButton={false} render={
                  <Link href="/#fitur" className={cn(
                    "px-4 py-3 rounded-lg text-base font-medium transition-colors",
                    isNavActive('/', '#fitur') ? "bg-brand-surface text-brand-primary font-bold" : "hover:bg-brand-surface"
                  )} />
                }>
                  Fitur
                </SheetClose>
                <div className="my-2 border-t border-border"></div>
                <SheetClose nativeButton={false} render={
                  <Link href={adminLink.href} className={cn(
                    "px-4 py-3 mt-2 rounded-lg text-center text-base font-medium transition-colors",
                    isLoggedIn 
                      ? "bg-brand-primary text-white hover:bg-brand-primary/90" 
                      : "bg-brand-primary text-white hover:bg-brand-primary/90"
                  )} />
                }>
                  {adminLink.labelMobile}
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
