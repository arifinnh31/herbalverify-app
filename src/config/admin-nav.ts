import { LayoutDashboard, Package, Factory, Key, ClipboardList, type LucideIcon } from 'lucide-react';

export interface SidebarLink {
  href: string;
  label: string;
  icon: LucideIcon;
  exact?: boolean;
}

export const sidebarLinks: SidebarLink[] = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/products', label: 'Produk', icon: Package },
  { href: '/admin/batches', label: 'Batch', icon: Factory },
  { href: '/admin/codes', label: 'Kode', icon: Key },
  { href: '/admin/scan-logs', label: 'Log Scan', icon: ClipboardList },
];
