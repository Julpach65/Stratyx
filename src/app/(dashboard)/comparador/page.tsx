"use client";
import { useState } from "react";
import { companies } from "@/lib/mock-data";
import { RiskBadge } from "@/components/ui/RiskBadge";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from "recharts";
import type { Company } from "@/lib/types";

const COLORS = ["#123B6D", "#1E7F5C", "#B38F00", "#9B1C1C"];

export default function ComparadorPage() {
    const [selected, setSelected] = useState<string[]>([companies[0].id, companies[1].id]);

    const toggleCompany = (id: string) => {
        if (selected.includes(id)) {
            if (selected.length > 1) setSelected((prev) => prev.filter((s) => s !== id));
        } else if (selected.length < 4) {
            setSelected((prev) => [...prev, id]);
        }
    };

    const selectedCompanies = selected.map((id) => companies.find((c) => c.id === id)!).filter(Boolean);

    const radarData = [
        { subject: "Financiero", ...Object.fromEntries(selectedCompanies.map((c) => [c.id, c.scores.financial])) },
        { subject: "Operativo", ...Object.fromEntries(selectedCompanies.map((c) => [c.id, c.scores.operational])) },
        { subject: "Tecnológico", ...Object.fromEntries(selectedCompanies.map((c) => [c.id, c.scores.technological])) },
        { subject: "Reputacional", ...Object.fromEntries(selectedCompanies.map((c) => [c.id, c.scores.reputational])) },
    ];

    const barData = [
        { metric: "Global", ...Object.fromEntries(selectedCompanies.map((c) => [c.id, c.scores.global])) },
        { metric: "Financiero", ...Object.fromEntries(selectedCompanies.map((c) => [c.id, c.scores.financial])) },
        { metric: "Operativo", ...Object.fromEntries(selectedCompanies.map((c) => [c.id, c.scores.operational])) },
        { metric: "Tecnológico", ...Object.fromEntries(selectedCompanies.map((c) => [c.id, c.scores.technological])) },
        { metric: "Reputacional", ...Object.fromEntries(selectedCompanies.map((c) => [c.id, c.scores.reputational])) },
    ];

    const COMPARISON_ROWS = [
        { label: "Score Global", getValue: (c: Company) => c.scores.global.toFixed(1) },
        { label: "Score Financiero", getValue: (c: Company) => c.scores.financial.toFixed(1) },
        { label: "Score Operativo", getValue: (c: Company) => c.scores.operational.toFixed(1) },
        { label: "Score Tecnológico", getValue: (c: Company) => c.scores.technological.toFixed(1) },
        { label: "Score Reputacional", getValue: (c: Company) => c.scores.reputational.toFixed(1) },
        { label: "Industria", getValue: (c: Company) => c.industry },
        { label: "País", getValue: (c: Company) => c.country },
        { label: "Empleados", getValue: (c: Company) => c.employeeCount.toLocaleString() },
        { label: "Ingresos", getValue: (c: Company) => `$${c.revenue}M` },
        { label: "Fundada", getValue: (c: Company) => String(c.foundedYear) },
    ];

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="text-3xl font-semibold text-[#1A1A1A]">Comparador de Empresas</h1>
                <p className="text-sm text-[#6B7280] mt-1">Selecciona hasta 4 empresas para comparar</p>
            </div>

            {/* Company selector */}
            <div className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#6B7280] mb-3">Empresas Seleccionadas ({selected.length}/4)</p>
                <div className="flex flex-wrap gap-2">
                    {companies.map((company) => {
                        const isSelected = selected.includes(company.id);
                        const idx = selected.indexOf(company.id);
                        return (
                            <button
                                key={company.id}
                                onClick={() => toggleCompany(company.id)}
                                className={`flex items-center gap-2 h-8 px-3 rounded-full text-xs font-medium border transition ${isSelected
                                        ? "text-white border-transparent"
                                        : "bg-white text-[#6B7280] border-gray-200 hover:border-[#123B6D]"
                                    }`}
                                style={isSelected ? { backgroundColor: COLORS[idx] } : {}}
                            >
                                {isSelected && <span className="w-2 h-2 rounded-full bg-white/60" />}
                                {company.tradeName ?? company.legalName}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-6">
                    <h4 className="text-base font-semibold text-[#1A1A1A] mb-4">Perfil de Riesgo Comparado</h4>
                    <ResponsiveContainer width="100%" height={240}>
                        <RadarChart data={radarData}>
                            <PolarGrid stroke="#E5E7EB" />
                            <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: "#6B7280" }} />
                            {selectedCompanies.map((c, i) => (
                                <Radar key={c.id} name={c.tradeName ?? c.legalName} dataKey={c.id} stroke={COLORS[i]} fill={COLORS[i]} fillOpacity={0.1} strokeWidth={2} />
                            ))}
                            <Tooltip contentStyle={{ fontSize: 12, border: "1px solid #E5E7EB", borderRadius: 6 }} />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-6">
                    <h4 className="text-base font-semibold text-[#1A1A1A] mb-4">Scores por Categoría</h4>
                    <ResponsiveContainer width="100%" height={240}>
                        <BarChart data={barData} margin={{ top: 0, right: 16, left: -16, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                            <XAxis dataKey="metric" tick={{ fontSize: 10, fill: "#6B7280" }} />
                            <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: "#6B7280" }} />
                            <Tooltip contentStyle={{ fontSize: 12, border: "1px solid #E5E7EB", borderRadius: 6 }} />
                            <Legend wrapperStyle={{ fontSize: 11 }} />
                            {selectedCompanies.map((c, i) => (
                                <Bar key={c.id} dataKey={c.id} name={c.tradeName ?? c.legalName} fill={COLORS[i]} />
                            ))}
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Comparison Table */}
            <div className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100">
                    <h4 className="text-base font-semibold text-[#1A1A1A]">Comparación Detallada</h4>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-[#F5F7FA] border-b border-gray-200">
                                <th className="px-6 py-3 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wide w-40">Métrica</th>
                                {selectedCompanies.map((company, i) => (
                                    <th key={company.id} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide whitespace-nowrap" style={{ color: COLORS[i] }}>
                                        <div className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                                            {company.tradeName ?? company.legalName}
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {COMPARISON_ROWS.map((row, ri) => (
                                <tr key={row.label} className={`border-b border-gray-100 ${ri % 2 === 0 ? "" : "bg-[#F9FAFB]"}`} style={{ height: 44 }}>
                                    <td className="px-6 py-3 text-sm font-medium text-[#6B7280]">{row.label}</td>
                                    {selectedCompanies.map((company) => (
                                        <td key={company.id} className="px-4 py-3 text-sm font-semibold text-[#1A1A1A]">
                                            {row.label === "Nivel Riesgo" ? (
                                                <RiskBadge level={company.riskLevel} size="sm" />
                                            ) : (
                                                row.getValue(company)
                                            )}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
