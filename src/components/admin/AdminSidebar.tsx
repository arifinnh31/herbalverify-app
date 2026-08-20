'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LogOut, Leaf, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';
import { LogoutConfirmModal } from '@/components/admin/LogoutConfirmModal';
import { sidebarLinks } from '@/config/admin-nav';



interface AdminSidebarProps {
  userEmail: string;
}

export function AdminSidebar({ userEmail }: AdminSidebarProps) {
  const pathname = usePathname();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  return (
    <>
      <aside className="hidden md:flex w-64 bg-white border-r border-border h-full flex-col fixed left-0 top-0 z-40">
        <div className="h-16 flex flex-row items-center gap-2 px-6 border-b border-border bg-brand-surface/50 justify-start shrink-0">
          <div className="bg-brand-primary p-1 rounded-lg">
            <Leaf className="h-4 w-4 text-brand-surface" />
          </div>
          <span className="font-bold text-lg text-brand-primary mt-0.5">HerbalVerify</span>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 px-2">Menu Utama</div>
          
          {sidebarLinks.map((link) => {
            const isActive = link.exact 
              ? pathname === link.href 
              : pathname.startsWith(link.href);
              
            return (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                  isActive 
                    ? "bg-brand-primary text-white shadow-md shadow-brand-primary/20" 
                    : "text-foreground hover:bg-brand-background hover:text-brand-primary"
                )}
              >
                <link.icon className="w-5 h-5" />
                <span className="font-medium">{link.label}</span>
              </Link>
            );
          })}

          {/* Separator + Link ke Website */}
          <div className="pt-4 mt-4 border-t border-border">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-2">Lainnya</div>
            <Link 
              href="/"

              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-foreground hover:bg-brand-background hover:text-brand-primary transition-colors"
            >
              <Globe className="w-5 h-5" />
              <span className="font-medium">Lihat Website</span>
            </Link>
          </div>
        </div>

        {/* User info + Logout */}
        <div className="p-4 border-t border-border space-y-3">
          <div className="px-2">
            <div className="text-sm font-semibold text-foreground leading-none mb-1">Admin</div>
            <div className="text-xs text-muted-foreground truncate" title={userEmail}>{userEmail}</div>
          </div>
          <button 
            type="button"
            onClick={() => setShowLogoutModal(true)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm w-full text-muted-foreground hover:bg-red-50 hover:text-red-600 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      <LogoutConfirmModal 
        isOpen={showLogoutModal} 
        onClose={() => setShowLogoutModal(false)} 
      />
    </>
  );
}
