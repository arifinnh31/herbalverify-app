'use client';

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

const chartConfig = {
  scans: {
    label: "Total Scan",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

interface DashboardChartProps {
  data: { day: string; scans: number }[];
}

export function DashboardChart({ data }: DashboardChartProps) {
  return (
    <ChartContainer config={chartConfig} className="min-h-[250px] w-full">
      <BarChart accessibilityLayer data={data}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="day" tickLine={false} tickMargin={10} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="scans" fill="var(--color-brand-primary)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
