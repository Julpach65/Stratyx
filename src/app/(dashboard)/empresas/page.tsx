"use client";
import { useState } from "react";
import Link from "next/link";
import { RiskBadge } from "@/components/ui/RiskBadge";
import { companies } from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { RiskLevel } from "@/lib/types";

const industries = ["Todas", "Manufactura", "Servicios Financieros", "Tecnología", "Capital de Riesgo", "Construcción", "Energía", "Farmacéutica", "Logística"];
const riskFilters = ["Todos", "Bajo", "Medio", "Alto"];

export default function EmpresasPage() {
    const [search, setSearch] = useState("");
    const [industryFilter, setIndustryFilter] = useState("Todas");
    const [riskFilter, setRiskFilter] = useState("Todos");

    const filtered = companies.filter((c) => {
        const matchSearch =
            c.legalName.toLowerCase().includes(search.toLowerCase()) ||
            (c.tradeName?.toLowerCase().includes(search.toLowerCase()) ?? false);
        const matchIndustry = industryFilter === "Todas" || c.industry === industryFilter;
        const matchRisk =
            riskFilter === "Todos" ||
            (riskFilter === "Bajo" && c.riskLevel === "low") ||
            (riskFilter === "Medio" && c.riskLevel === "medium") ||
            (riskFilter === "Alto" && c.riskLevel === "high");
        return matchSearch && matchIndustry && matchRisk;
    });

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-semibold text-[#1A1A1A]">Empresas Evaluadas</h1>
                    <p className="text-sm text-[#6B7280] mt-1">{companies.length} empresas en cartera</p>
                </div>
                <Link href="/empresas/nueva">
                    <button
                        className="h-10 px-5 rounded-[6px] text-sm font-semibold text-white flex items-center gap-2"
                        style={{ backgroundColor: "#123B6D" }}
                    >
                        <span className="material-symbols-outlined text-[16px]">add</span>
                        Nueva Evaluación
                    </button>
                </Link>
            </div>

            {/* Filter Bar */}
            <div className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] px-4 py-3 flex items-center gap-3 flex-wrap">
                <div className="relative flex-1 min-w-[200px]">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[16px] text-[#6B7280]">
                        search
                    </span>
                    <input
                        type="text"
                        placeholder="Buscar empresa..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full h-9 pl-9 pr-3 border border-gray-200 rounded-[6px] text-sm focus:outline-none focus:ring-2 focus:ring-[#123B6D]"
                    />
                </div>

                <select
                    value={industryFilter}
                    onChange={(e) => setIndustryFilter(e.target.value)}
                    className="h-9 px-3 border border-gray-200 rounded-[6px] text-sm text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#123B6D] bg-white"
                >
                    {industries.map((i) => <option key={i}>{i}</option>)}
                </select>

                <div className="flex gap-1">
                    {riskFilters.map((f) => (
                        <button
                            key={f}
                            onClick={() => setRiskFilter(f)}
                            className={`h-9 px-3 rounded-[6px] text-xs font-medium border transition ${riskFilter === f
                                    ? "bg-[#123B6D] text-white border-[#123B6D]"
                                    : "bg-white text-[#6B7280] border-gray-200 hover:border-[#123B6D]"
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                <span className="text-xs text-[#6B7280] ml-auto whitespace-nowrap">
                    {filtered.length} de {companies.length} empresas
                </span>
            </div>

            {/* Table */}
            <div className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-[#F5F7FA] border-b border-gray-200">
                                {["Nombre", "Industria", "Ingresos", "Score Global", "Financiero", "Operativo", "Tecnológico", "Nivel Riesgo", "Última Act.", ""].map((h) => (
                                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wide whitespace-nowrap">
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((company) => (
                                <tr
                                    key={company.id}
                                    className="border-b border-gray-100 hover:bg-blue-50/30 transition-colors"
                                    style={{ height: 48 }}
                                >
                                    <td className="px-4 py-3">
                                        <Link href={`/empresas/${company.id}`}>
                                            <p className="font-medium text-[#123B6D] hover:underline text-sm whitespace-nowrap">
                                                {company.tradeName ?? company.legalName}
                                            </p>
                                            <p className="text-xs text-[#6B7280]">{company.country}</p>
                                        </Link>
                                    </td>
                                    <td className="px-4 py-3 text-sm text-[#1A1A1A] whitespace-nowrap">{company.industry}</td>
                                    <td className="px-4 py-3 text-sm font-medium text-[#1A1A1A]">{formatCurrency(company.revenue)}</td>
                                    <td className="px-4 py-3">
                                        <span className="text-sm font-bold text-[#123B6D]">{company.scores.global.toFixed(1)}</span>
                                    </td>
                                    <td className="px-4 py-3 text-sm text-[#1A1A1A]">{company.scores.financial.toFixed(1)}</td>
                                    <td className="px-4 py-3 text-sm text-[#1A1A1A]">{company.scores.operational.toFixed(1)}</td>
                                    <td className="px-4 py-3 text-sm text-[#1A1A1A]">{company.scores.technological.toFixed(1)}</td>
                                    <td className="px-4 py-3"><RiskBadge level={company.riskLevel} /></td>
                                    <td className="px-4 py-3 text-xs text-[#6B7280] whitespace-nowrap">{formatDate(company.lastEvaluated)}</td>
                                    <td className="px-4 py-3">
                                        <Link href={`/empresas/${company.id}`}>
                                            <button className="text-xs font-medium text-[#123B6D] hover:underline px-2 py-1 border border-[#123B6D] rounded transition hover:bg-[#123B6D] hover:text-white">
                                                Ver
                                            </button>
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {/* Pagination */}
                <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
                    <p className="text-xs text-[#6B7280]">Mostrando {filtered.length} de {companies.length} empresas</p>
                    <div className="flex gap-1">
                        {[1, 2, 3].map((p) => (
                            <button
                                key={p}
                                className={`w-8 h-8 text-xs rounded border ${p === 1 ? "bg-[#123B6D] text-white border-[#123B6D]" : "bg-white text-[#6B7280] border-gray-200"
                                    }`}
                            >
                                {p}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
