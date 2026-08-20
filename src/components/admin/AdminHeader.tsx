'use client';

import { useState } from 'react';
import { User, Menu, LogOut, Leaf, Globe } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { LogoutConfirmModal } from '@/components/admin/LogoutConfirmModal';
import { sidebarLinks } from '@/config/admin-nav';



interface AdminHeaderProps {
  userEmail: string;
}

export function AdminHeader({ userEmail }: AdminHeaderProps) {
  const pathname = usePathname();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  
  return (
    <>
      <header className="h-16 bg-white border-b border-border flex items-center justify-between px-4 sm:px-8 sticky top-0 z-30">
        <div className="flex items-center">
          <div className="md:hidden mr-4">
            <Sheet>
              <SheetTrigger render={<Button variant="ghost" size="icon" />}>
                <Menu className="h-6 w-6 text-brand-primary" />
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-64 flex flex-col h-full gap-0">
                <SheetHeader className="h-16 flex flex-row items-center px-6 border-b border-border bg-brand-surface/50 justify-start shrink-0 m-0">
                  <SheetTitle className="flex items-center gap-2 m-0 p-0 text-left w-full">
                    <div className="bg-brand-primary p-1 rounded-lg">
                      <Leaf className="h-4 w-4 text-brand-surface" />
                    </div>
                    <span className="font-bold text-lg text-brand-primary mt-0.5">HerbalVerify</span>
                  </SheetTitle>
                </SheetHeader>

                <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 px-2">Menu Utama</div>
                  {sidebarLinks.map((link) => {
                    const isActive = link.exact 
                      ? pathname === link.href 
                      : pathname.startsWith(link.href);
                      
                    return (
                      <SheetClose key={link.href} nativeButton={false} render={
                        <Link 
                          href={link.href}
                          className={cn(
                            "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                            isActive 
                              ? "bg-brand-primary text-white shadow-md shadow-brand-primary/20" 
                              : "text-foreground hover:bg-brand-background hover:text-brand-primary"
                          )}
                        />
                      }>
                        <link.icon className="w-5 h-5" />
                        <span className="font-medium">{link.label}</span>
                      </SheetClose>
                    );
                  })}

                  {/* Link ke Website */}
                  <div className="pt-4 mt-4 border-t border-border">
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-2">Lainnya</div>
                    <SheetClose nativeButton={false} render={
                      <Link 
                        href="/"

                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-foreground hover:bg-brand-background hover:text-brand-primary transition-colors"
                      />
                    }>
                      <Globe className="w-5 h-5" />
                      <span className="font-medium">Lihat Website</span>
                    </SheetClose>
                  </div>
                </div>

                {/* User info + Logout */}
                <div className="p-4 border-t border-border mt-auto shrink-0 space-y-3">
                  <div className="px-2">
                    <div className="text-sm font-semibold text-foreground leading-none mb-1">Admin</div>
                    <div className="text-xs text-muted-foreground truncate">{userEmail}</div>
                  </div>
                  <Button 
                    type="button"
                    variant="ghost"
                    onClick={() => setShowLogoutModal(true)}
                    className="flex items-center justify-start gap-3 px-3 py-2.5 rounded-lg text-sm w-full text-muted-foreground hover:bg-red-50 hover:text-red-600 transition-colors"
                  >
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">Logout</span>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-sm font-semibold text-foreground leading-none mb-1">Admin</div>
              <div className="text-[10px] sm:text-xs text-muted-foreground leading-none truncate max-w-[150px] sm:max-w-[200px]" title={userEmail}>{userEmail}</div>
            </div>
            <div className="h-10 w-10 shrink-0 rounded-full bg-brand-surface flex items-center justify-center text-brand-primary border border-brand-light/20">
              <User className="w-5 h-5" />
            </div>
          </div>
        </div>
      </header>

      <LogoutConfirmModal 
        isOpen={showLogoutModal} 
        onClose={() => setShowLogoutModal(false)} 
      />
    </>
  );
}
