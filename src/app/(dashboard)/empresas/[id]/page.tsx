"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    Radar,
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";
import { companies, evaluations, riskTrend } from "@/lib/mock-data";
import { RiskBadge } from "@/components/ui/RiskBadge";
import { ScoreDisplay } from "@/components/ui/ScoreDisplay";
import { formatCurrency, formatDate } from "@/lib/utils";
import { useState } from "react";

const TABS = ["Resumen", "Financiero", "Operativo", "Tecnológico", "Reputacional", "Histórico"];

export default function CompanyProfilePage() {
    const { id } = useParams<{ id: string }>();
    const company = companies.find((c) => c.id === id) ?? companies[0];
    const [activeTab, setActiveTab] = useState("Resumen");

    const radarData = [
        { subject: "Financiero", score: company.scores.financial },
        { subject: "Operativo", score: company.scores.operational },
        { subject: "Tecnológico", score: company.scores.technological },
        { subject: "Reputacional", score: company.scores.reputational },
    ];

    const companyEvals = evaluations.filter((e) => e.companyId === company.id);

    const scoreBreakdown = [
        { label: "Financiero", score: company.scores.financial, weight: "35%" },
        { label: "Operativo", score: company.scores.operational, weight: "25%" },
        { label: "Tecnológico", score: company.scores.technological, weight: "20%" },
        { label: "Reputacional", score: company.scores.reputational, weight: "20%" },
    ];

    return (
        <div className="flex flex-col gap-6">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                <Link href="/empresas" className="hover:text-[#123B6D]">Empresas</Link>
                <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                <span className="text-[#1A1A1A] font-medium">{company.tradeName ?? company.legalName}</span>
            </div>

            {/* Company Header Card */}
            <div className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-6">
                <div className="flex items-start justify-between">
                    <div className="flex items-start gap-6">
                        {/* Logo placeholder */}
                        <div className="w-16 h-16 rounded-[8px] flex items-center justify-center text-white font-bold text-xl" style={{ backgroundColor: "#0B1F3B" }}>
                            {(company.tradeName ?? company.legalName).substring(0, 2).toUpperCase()}
                        </div>
                        <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-3">
                                <h1 className="text-2xl font-semibold text-[#1A1A1A]">{company.legalName}</h1>
                                <RiskBadge level={company.riskLevel} />
                            </div>
                            <p className="text-sm text-[#6B7280]">
                                {company.industry} · {company.country} · Fundada {company.foundedYear}
                            </p>
                            {company.taxId && (
                                <p className="text-xs text-[#6B7280]">RFC / TAX ID: {company.taxId}</p>
                            )}
                            <p className="text-xs text-[#6B7280] max-w-xl mt-1">{company.description}</p>
                        </div>
                    </div>

                    {/* Global Score */}
                    <div className="flex flex-col items-end gap-1">
                        <p className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">Score Global</p>
                        <ScoreDisplay score={company.scores.global} size="2xl" />
                        <p className="text-xs text-[#6B7280]">Última evaluación: {formatDate(company.lastEvaluated)}</p>
                    </div>
                </div>

                {/* Stats strip */}
                <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-100">
                    <div>
                        <p className="text-xs text-[#6B7280]">Ingresos</p>
                        <p className="text-xl font-semibold text-[#1A1A1A]">{formatCurrency(company.revenue)}</p>
                    </div>
                    <div>
                        <p className="text-xs text-[#6B7280]">Empleados</p>
                        <p className="text-xl font-semibold text-[#1A1A1A]">{company.employeeCount.toLocaleString()}</p>
                    </div>
                    <div>
                        <p className="text-xs text-[#6B7280]">País</p>
                        <p className="text-xl font-semibold text-[#1A1A1A]">{company.country}</p>
                    </div>
                    <div>
                        <p className="text-xs text-[#6B7280]">Evaluaciones</p>
                        <p className="text-xl font-semibold text-[#1A1A1A]">{companyEvals.length}</p>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-0 border-b border-gray-200 bg-white px-6 rounded-t-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
                {TABS.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-4 text-sm font-medium border-b-2 transition-colors ${activeTab === tab
                                ? "text-[#123B6D] border-[#123B6D]"
                                : "text-[#6B7280] border-transparent hover:text-[#1A1A1A]"
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Tab content */}
            {activeTab === "Resumen" && (
                <div className="grid grid-cols-12 gap-4">
                    {/* Score breakdown */}
                    <div className="col-span-7 bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-6">
                        <h4 className="text-base font-semibold text-[#1A1A1A] mb-4">Desglose por Categoría</h4>
                        <div className="flex flex-col gap-4">
                            {scoreBreakdown.map((item) => (
                                <div key={item.label} className="flex flex-col gap-1">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium text-[#1A1A1A]">{item.label}</span>
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs text-[#6B7280]">{item.weight}</span>
                                            <span className="text-sm font-semibold text-[#123B6D]">{item.score.toFixed(1)}</span>
                                        </div>
                                    </div>
                                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full rounded-full transition-all duration-500"
                                            style={{
                                                width: `${item.score}%`,
                                                backgroundColor: item.score >= 80 ? "#1E7F5C" : item.score >= 60 ? "#123B6D" : "#9B1C1C",
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Radar Chart */}
                    <div className="col-span-5 bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-6">
                        <h4 className="text-base font-semibold text-[#1A1A1A] mb-2">Perfil de Riesgo</h4>
                        <ResponsiveContainer width="100%" height={220}>
                            <RadarChart data={radarData}>
                                <PolarGrid stroke="#E5E7EB" />
                                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: "#6B7280" }} />
                                <Radar
                                    name="Score"
                                    dataKey="score"
                                    stroke="#123B6D"
                                    fill="#123B6D"
                                    fillOpacity={0.2}
                                    strokeWidth={2}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Risk Trend */}
                    <div className="col-span-12 bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-6">
                        <h4 className="text-base font-semibold text-[#1A1A1A] mb-4">Evolución del Score Global</h4>
                        <ResponsiveContainer width="100%" height={160}>
                            <LineChart data={riskTrend} margin={{ top: 0, right: 16, left: -16, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                                <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#6B7280" }} />
                                <YAxis domain={[60, 90]} tick={{ fontSize: 11, fill: "#6B7280" }} />
                                <Tooltip contentStyle={{ fontSize: 12, border: "1px solid #E5E7EB", borderRadius: 6 }} />
                                <Line type="monotone" dataKey="global" name="Score Global" stroke="#123B6D" strokeWidth={2.5} dot={{ r: 3 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            )}

            {activeTab !== "Resumen" && (
                <div className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-8 flex flex-col items-center justify-center gap-4 min-h-[300px]">
                    <span className="material-symbols-outlined text-5xl text-[#E5E7EB]">analytics</span>
                    <div className="text-center">
                        <p className="text-[#1A1A1A] font-medium">Módulo {activeTab}</p>
                        <p className="text-[#6B7280] text-sm">Ver pestaña en módulo dedicado</p>
                    </div>
                    {activeTab === "Financiero" && (
                        <Link href={`/empresas/${company.id}/financiero`}>
                            <button className="h-9 px-4 rounded-[6px] text-sm font-medium text-white" style={{ backgroundColor: "#123B6D" }}>
                                Abrir Análisis Financiero
                            </button>
                        </Link>
                    )}
                </div>
            )}
        </div>
    );
}
