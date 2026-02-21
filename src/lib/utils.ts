import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { RiskLevel } from "./types";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function getRiskLevelLabel(level: RiskLevel): string {
    const labels: Record<RiskLevel, string> = {
        low: "RIESGO BAJO",
        medium: "RIESGO MEDIO",
        high: "RIESGO ALTO",
    };
    return labels[level];
}

export function getRiskLevelColors(level: RiskLevel) {
    const colors = {
        low: {
            bg: "bg-[#ECFDF5]",
            text: "text-[#1E7F5C]",
            border: "border-[#1E7F5C]",
            dot: "bg-[#1E7F5C]",
        },
        medium: {
            bg: "bg-[#FFFBEB]",
            text: "text-[#B38F00]",
            border: "border-[#B38F00]",
            dot: "bg-[#B38F00]",
        },
        high: {
            bg: "bg-[#FEF2F2]",
            text: "text-[#9B1C1C]",
            border: "border-[#9B1C1C]",
            dot: "bg-[#9B1C1C]",
        },
    };
    return colors[level];
}

export function scoreToRiskLevel(score: number): RiskLevel {
    if (score >= 80) return "low";
    if (score >= 60) return "medium";
    return "high";
}

export function formatCurrency(value: number, suffix = "M"): string {
    if (value >= 1000) return `$${(value / 1000).toFixed(1)}B`;
    if (value >= 1) return `$${value.toFixed(1)}${suffix}`;
    return `$${(value * 1000).toFixed(0)}K`;
}

export function formatPercentage(value: number): string {
    return `${value.toFixed(1)}%`;
}

export function formatDate(date: Date): string {
    return new Intl.DateTimeFormat("es-MX", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    }).format(new Date(date));
}

export function formatRelativeTime(date: Date): string {
    const now = new Date();
    const diffMs = now.getTime() - new Date(date).getTime();
    const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHrs / 24);
    if (diffHrs < 1) return "hace menos de 1h";
    if (diffHrs < 24) return `hace ${diffHrs}h`;
    if (diffDays === 1) return "hace 1 día";
    return `hace ${diffDays} días`;
}
