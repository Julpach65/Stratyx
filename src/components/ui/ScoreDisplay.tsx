"use client";
import { cn } from "@/lib/utils";

interface ScoreDisplayProps {
    score: number;
    size?: "lg" | "xl" | "2xl";
    showLabel?: boolean;
    className?: string;
}

const sizes = {
    lg: "text-4xl",
    xl: "text-5xl",
    "2xl": "text-7xl",
};

function scoreColor(score: number): string {
    if (score >= 80) return "text-[#1E7F5C]";
    if (score >= 60) return "text-[#123B6D]";
    return "text-[#9B1C1C]";
}

export function ScoreDisplay({
    score,
    size = "xl",
    showLabel = false,
    className,
}: ScoreDisplayProps) {
    return (
        <div className={cn("flex flex-col items-start gap-1", className)}>
            {showLabel && (
                <span className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
                    Score Global
                </span>
            )}
            <span className={cn("font-semibold leading-none", sizes[size], scoreColor(score))}>
                {score.toFixed(1)}
            </span>
        </div>
    );
}
