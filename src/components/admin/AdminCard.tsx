import React from 'react';
import { cn } from '@/lib/utils';

interface AdminCardProps {
  children: React.ReactNode;
  className?: string;
}

export function AdminCard({ children, className }: AdminCardProps) {
  return (
    <div className={cn("bg-white rounded-xl shadow-sm border border-border p-4 sm:p-6 w-full min-w-0 overflow-hidden", className)}>
      {children}
    </div>
  );
}
