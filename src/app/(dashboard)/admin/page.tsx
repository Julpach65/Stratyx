"use client";
import { useState } from "react";
import { users } from "@/lib/mock-data";
import { formatRelativeTime } from "@/lib/utils";
import type { UserRole, UserStatus } from "@/lib/types";

const roleLabels: Record<UserRole, string> = {
    admin: "Administrador",
    analyst_senior: "Analista Senior",
    analyst: "Analista",
    viewer: "Observador",
};

const roleColors: Record<UserRole, string> = {
    admin: "bg-[#EEF2FF] text-[#4338CA] border-[#6366F1]",
    analyst_senior: "bg-[#EFF6FF] text-[#1D4ED8] border-[#3B82F6]",
    analyst: "bg-[#F0FDF4] text-[#166534] border-[#22C55E]",
    viewer: "bg-[#F9FAFB] text-[#6B7280] border-gray-300",
};

const statusColors: Record<UserStatus, string> = {
    active: "bg-[#ECFDF5] text-[#1E7F5C] border-[#1E7F5C]",
    inactive: "bg-[#FFFBEB] text-[#B38F00] border-[#B38F00]",
    suspended: "bg-[#FEF2F2] text-[#9B1C1C] border-[#9B1C1C]",
};

const statusLabels: Record<UserStatus, string> = {
    active: "Activo",
    inactive: "Inactivo",
    suspended: "Suspendido",
};

export default function AdminPage() {
    const [roleFilter, setRoleFilter] = useState<string>("Todos");
    const [statusFilter, setStatusFilter] = useState<string>("Todos");

    const filtered = users.filter((u) => {
        const matchRole = roleFilter === "Todos" || u.role === roleFilter;
        const matchStatus = statusFilter === "Todos" || u.status === statusFilter;
        return matchRole && matchStatus;
    });

    const kpis = [
        { label: "Usuarios Activos", value: users.filter((u) => u.status === "active").length },
        { label: "Analistas", value: users.filter((u) => u.role === "analyst" || u.role === "analyst_senior").length },
        { label: "Administradores", value: users.filter((u) => u.role === "admin").length },
        { label: "Suspendidos", value: users.filter((u) => u.status === "suspended").length },
    ];

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-semibold text-[#1A1A1A]">Administración del Sistema</h1>
                    <p className="text-sm text-[#6B7280] mt-1">Gestión de usuarios y permisos</p>
                </div>
                <button
                    className="h-10 px-5 rounded-[6px] text-sm font-semibold text-white flex items-center gap-2"
                    style={{ backgroundColor: "#123B6D" }}
                >
                    <span className="material-symbols-outlined text-[16px]">person_add</span>
                    Invitar Usuario
                </button>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-4 gap-4">
                {kpis.map((k) => (
                    <div key={k.label} className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-5">
                        <p className="text-xs text-[#6B7280] uppercase tracking-wide">{k.label}</p>
                        <p className="text-4xl font-semibold text-[#1A1A1A] mt-1">{k.value}</p>
                    </div>
                ))}
            </div>

            {/* Filters */}
            <div className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] px-4 py-3 flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-[#6B7280] uppercase">Rol:</span>
                    <div className="flex gap-1">
                        {["Todos", "admin", "analyst_senior", "analyst", "viewer"].map((r) => (
                            <button
                                key={r}
                                onClick={() => setRoleFilter(r)}
                                className={`h-7 px-3 rounded text-xs font-medium border transition ${roleFilter === r ? "bg-[#123B6D] text-white border-[#123B6D]" : "bg-white text-[#6B7280] border-gray-200 hover:border-[#123B6D]"
                                    }`}
                            >
                                {r === "Todos" ? "Todos" : roleLabels[r as UserRole]}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-[#6B7280] uppercase">Estado:</span>
                    <div className="flex gap-1">
                        {["Todos", "active", "inactive", "suspended"].map((s) => (
                            <button
                                key={s}
                                onClick={() => setStatusFilter(s)}
                                className={`h-7 px-3 rounded text-xs font-medium border transition ${statusFilter === s ? "bg-[#123B6D] text-white border-[#123B6D]" : "bg-white text-[#6B7280] border-gray-200 hover:border-[#123B6D]"
                                    }`}
                            >
                                {s === "Todos" ? "Todos" : statusLabels[s as UserStatus]}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Users Table */}
            <div className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] overflow-hidden">
                <table className="w-full">
                    <thead>
                        <tr className="bg-[#F5F7FA] border-b border-gray-200">
                            {["Usuario", "Email", "Rol", "Departamento", "Último Acceso", "Estado", "Acciones"].map((h) => (
                                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wide whitespace-nowrap">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((user) => (
                            <tr key={user.id} className="border-b border-gray-100 hover:bg-blue-50/30" style={{ height: 56 }}>
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-white flex-shrink-0" style={{ backgroundColor: "#0B1F3B" }}>
                                            {user.name.split(" ").map((n) => n[0]).join("").substring(0, 2)}
                                        </div>
                                        <span className="text-sm font-medium text-[#1A1A1A]">{user.name}</span>
                                    </div>
                                </td>
                                <td className="px-4 py-3 text-sm text-[#6B7280]">{user.email}</td>
                                <td className="px-4 py-3">
                                    <span className={`text-[11px] font-medium px-2 py-0.5 rounded border ${roleColors[user.role]}`}>
                                        {roleLabels[user.role]}
                                    </span>
                                </td>
                                <td className="px-4 py-3 text-sm text-[#1A1A1A]">{user.department}</td>
                                <td className="px-4 py-3 text-xs text-[#6B7280]">{formatRelativeTime(user.lastLogin)}</td>
                                <td className="px-4 py-3">
                                    <span className={`text-[11px] font-medium px-2 py-0.5 rounded border ${statusColors[user.status]}`}>
                                        {statusLabels[user.status]}
                                    </span>
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex gap-1">
                                        <button className="w-7 h-7 rounded border border-gray-200 hover:border-[#123B6D] hover:text-[#123B6D] flex items-center justify-center transition">
                                            <span className="material-symbols-outlined text-[14px]">edit</span>
                                        </button>
                                        <button className="w-7 h-7 rounded border border-gray-200 hover:border-[#9B1C1C] hover:text-[#9B1C1C] flex items-center justify-center transition">
                                            <span className="material-symbols-outlined text-[14px]">block</span>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
