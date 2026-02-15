"use client";

import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: "up" | "down" | "neutral";
}

export function StatsCard({ title, value, subtitle, trend }: StatsCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,.06)] border border-gray-100 p-6">
      <p className="text-sm text-[var(--text-secondary)] uppercase tracking-wider font-medium mb-2">
        {title}
      </p>
      <p className="text-3xl font-bold text-[var(--text-primary)] mb-1">
        {value}
      </p>
      {subtitle && (
        <p className={cn(
          "text-sm",
          trend === "up" && "text-[var(--color-success)]",
          trend === "down" && "text-[var(--color-error)]",
          trend === "neutral" && "text-[var(--text-secondary)]"
        )}>
          {subtitle}
        </p>
      )}
    </div>
  );
}