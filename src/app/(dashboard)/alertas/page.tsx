"use client";
import { useState } from "react";
import Link from "next/link";
import { alerts } from "@/lib/mock-data";
import { formatRelativeTime } from "@/lib/utils";
import type { AlertSeverity, AlertStatus } from "@/lib/types";

const severityColors: Record<AlertSeverity, { bg: string; text: string; dot: string }> = {
    critical: { bg: "bg-[#FEF2F2]", text: "text-[#9B1C1C]", dot: "bg-[#9B1C1C]" },
    high: { bg: "bg-[#FFF7ED]", text: "text-[#B38F00]", dot: "bg-[#B38F00]" },
    medium: { bg: "bg-[#FFFBEB]", text: "text-[#B38F00]", dot: "bg-[#B38F00]" },
    low: { bg: "bg-[#F0FDF4]", text: "text-[#1E7F5C]", dot: "bg-[#1E7F5C]" },
};

const statusLabels: Record<AlertStatus, string> = {
    active: "Activa",
    acknowledged: "Revisada",
    closed: "Cerrada",
};

const statusColors: Record<AlertStatus, string> = {
    active: "bg-[#FEF2F2] text-[#9B1C1C] border-[#9B1C1C]",
    acknowledged: "bg-[#FFFBEB] text-[#B38F00] border-[#B38F00]",
    closed: "bg-[#ECFDF5] text-[#1E7F5C] border-[#1E7F5C]",
};

const SEVERITY_FILTERS = ["Todas", "critical", "high", "medium", "low"];
const STATUS_FILTERS = ["Todos", "active", "acknowledged", "closed"];

export default function AlertsPage() {
    const [severityFilter, setSeverityFilter] = useState("Todas");
    const [statusFilter, setStatusFilter] = useState("Todos");

    const filtered = alerts.filter((a) => {
        const matchSev = severityFilter === "Todas" || a.severity === severityFilter;
        const matchStatus = statusFilter === "Todos" || a.status === statusFilter;
        return matchSev && matchStatus;
    });

    const criticalCount = alerts.filter((a) => a.severity === "critical" && a.status === "active").length;
    const activeCount = alerts.filter((a) => a.status === "active").length;

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-semibold text-[#1A1A1A]">Centro de Alertas</h1>
                    <p className="text-sm text-[#6B7280] mt-1">
                        {activeCount} alertas activas · {criticalCount} críticas
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="bg-[#FEF2F2] border border-[#9B1C1C]/30 rounded-[8px] px-4 py-2 flex items-center gap-2">
                        <span className="w-2 h-2 bg-[#9B1C1C] rounded-full animate-pulse" />
                        <span className="text-sm font-semibold text-[#9B1C1C]">{criticalCount} Críticas</span>
                    </div>
                </div>
            </div>

            {/* Filter Bar */}
            <div className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] px-4 py-3 flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide">Severidad:</span>
                    <div className="flex gap-1">
                        {SEVERITY_FILTERS.map((f) => (
                            <button
                                key={f}
                                onClick={() => setSeverityFilter(f)}
                                className={`h-7 px-3 rounded text-xs font-medium border transition capitalize ${severityFilter === f
                                        ? "bg-[#123B6D] text-white border-[#123B6D]"
                                        : "bg-white text-[#6B7280] border-gray-200 hover:border-[#123B6D]"
                                    }`}
                            >
                                {f === "Todas" ? f : f}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide">Estado:</span>
                    <div className="flex gap-1">
                        {STATUS_FILTERS.map((f) => (
                            <button
                                key={f}
                                onClick={() => setStatusFilter(f)}
                                className={`h-7 px-3 rounded text-xs font-medium border transition capitalize ${statusFilter === f
                                        ? "bg-[#123B6D] text-white border-[#123B6D]"
                                        : "bg-white text-[#6B7280] border-gray-200 hover:border-[#123B6D]"
                                    }`}
                            >
                                {f === "Todos" ? f : statusLabels[f as AlertStatus]}
                            </button>
                        ))}
                    </div>
                </div>
                <span className="ml-auto text-xs text-[#6B7280]">{filtered.length} alertas</span>
            </div>

            {/* Alerts List */}
            <div className="flex flex-col gap-3">
                {filtered.map((alert) => {
                    const sev = severityColors[alert.severity];
                    return (
                        <div
                            key={alert.id}
                            className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-4 flex items-start gap-4 hover:shadow-md transition-shadow"
                        >
                            {/* Severity dot */}
                            <div className="pt-0.5">
                                <span className={`w-3 h-3 rounded-full block mt-1 ${sev.dot}`} />
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <p className="font-medium text-[#1A1A1A] text-sm">{alert.title}</p>
                                        <p className="text-xs text-[#6B7280] mt-0.5">
                                            <Link href={`/empresas/${alert.companyId}`} className="text-[#123B6D] hover:underline font-medium">
                                                {alert.companyName}
                                            </Link>
                                            {" · "}
                                            {alert.type.charAt(0).toUpperCase() + alert.type.slice(1)}
                                            {" · "}
                                            {formatRelativeTime(alert.createdAt)}
                                        </p>
                                        <p className="text-xs text-[#6B7280] mt-1 max-w-2xl">{alert.description}</p>
                                    </div>

                                    <div className="flex items-center gap-2 flex-shrink-0">
                                        <span
                                            className={`text-[11px] font-medium uppercase tracking-wide px-2 py-0.5 rounded border ${statusColors[alert.status]}`}
                                        >
                                            {statusLabels[alert.status]}
                                        </span>
                                        <span
                                            className={`text-[11px] font-medium uppercase tracking-wide px-2 py-0.5 rounded ${sev.bg} ${sev.text}`}
                                        >
                                            {alert.severity}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 mt-3">
                                    <p className="text-xs text-[#6B7280]">Asignada a: <span className="text-[#1A1A1A] font-medium">{alert.assignedTo}</span></p>
                                    <div className="flex gap-2 ml-auto">
                                        {alert.status === "active" && (
                                            <button className="text-xs font-medium text-[#123B6D] border border-[#123B6D] rounded px-3 py-1 hover:bg-[#123B6D] hover:text-white transition">
                                                Revisar
                                            </button>
                                        )}
                                        {alert.status !== "closed" && (
                                            <button className="text-xs font-medium text-[#6B7280] border border-gray-300 rounded px-3 py-1 hover:bg-gray-100 transition">
                                                Cerrar
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
