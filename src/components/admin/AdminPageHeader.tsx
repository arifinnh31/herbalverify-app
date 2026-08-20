import React from 'react';

interface AdminPageHeaderProps {
  title: string;
  action?: React.ReactNode;
}

export function AdminPageHeader({ title, action }: AdminPageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <h1 className="text-2xl font-bold text-foreground">{title}</h1>
      {action && (
        <div className="w-full sm:w-auto">
          {action}
        </div>
      )}
    </div>
  );
}
