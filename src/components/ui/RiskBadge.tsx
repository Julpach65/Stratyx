"use client";
import { cn, getRiskLevelColors, getRiskLevelLabel } from "@/lib/utils";
import type { RiskLevel } from "@/lib/types";

interface RiskBadgeProps {
    level: RiskLevel;
    className?: string;
    size?: "sm" | "md";
}

export function RiskBadge({ level, className, size = "md" }: RiskBadgeProps) {
    const colors = getRiskLevelColors(level);
    return (
        <span
            className={cn(
                "inline-flex items-center gap-1.5 font-medium border rounded",
                colors.bg,
                colors.text,
                colors.border,
                size === "md" ? "px-3 py-0.5 text-xs h-6" : "px-2 py-0 text-[11px] h-5",
                className
            )}
        >
            <span className={cn("w-1.5 h-1.5 rounded-full", colors.dot)} />
            {getRiskLevelLabel(level)}
        </span>
    );
}
