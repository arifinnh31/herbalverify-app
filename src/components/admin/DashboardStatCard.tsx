import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

interface DashboardStatCardProps {
  title: string;
  icon: React.ReactNode;
  value: string | number;
  valueColorClass?: string;
  subtitle?: React.ReactNode;
}

export function DashboardStatCard({ title, icon, value, valueColorClass = "text-foreground", subtitle }: DashboardStatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-xs sm:text-sm font-medium">{title}</CardTitle>
        <div className="shrink-0">
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className={`text-xl sm:text-2xl font-bold ${valueColorClass}`}>{value}</div>
        {subtitle && (
          <div className="text-[10px] sm:text-xs text-muted-foreground mt-1 flex items-center">
            {subtitle}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
