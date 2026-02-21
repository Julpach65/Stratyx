"use client";
import { cn } from "@/lib/utils";
import type { RiskLevel } from "@/lib/types";

interface KpiCardProps {
    label: string;
    value: string | number;
    subtitle?: string;
    valueColor?: string;
    icon?: React.ReactNode;
    trend?: { direction: "up" | "down"; value: string; positive?: boolean };
    className?: string;
}

export function KpiCard({
    label,
    value,
    subtitle,
    valueColor,
    icon,
    trend,
    className,
}: KpiCardProps) {
    return (
        <div
            className={cn(
                "bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-6 flex flex-col gap-2",
                className
            )}
        >
            <div className="flex items-start justify-between">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
                    {label}
                </p>
                {icon && <div className="text-[#6B7280]">{icon}</div>}
            </div>
            <p
                className={cn("text-5xl font-semibold leading-none", valueColor ?? "text-[#0B1F3B]")}
            >
                {value}
            </p>
            {subtitle && <p className="text-xs text-[#6B7280]">{subtitle}</p>}
            {trend && (
                <p
                    className={cn(
                        "text-xs font-medium",
                        trend.positive === false
                            ? "text-[#9B1C1C]"
                            : "text-[#1E7F5C]"
                    )}
                >
                    {trend.direction === "up" ? "▲" : "▼"} {trend.value}
                </p>
            )}
        </div>
    );
}
