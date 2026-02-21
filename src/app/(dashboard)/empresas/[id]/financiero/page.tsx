"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
    ComposedChart,
    Bar,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    AreaChart,
    Area,
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
} from "recharts";
import { companies, financialMetrics } from "@/lib/mock-data";

const incomeData = [
    { year: "2019", ingresos: 3200, ebitda: 512 },
    { year: "2020", ingresos: 3400, ebitda: 544 },
    { year: "2021", ingresos: 3800, ebitda: 654 },
    { year: "2022", ingresos: 4200, ebitda: 722 },
    { year: "2023", ingresos: 4800, ebitda: 883 },
];

const capitalData = [
    { name: "Deuda CP", value: 620, color: "#9B1C1C" },
    { name: "Deuda LP", value: 1780, color: "#B38F00" },
    { name: "Patrimonio", value: 2400, color: "#1E7F5C" },
];

const cashflowData = [
    { quarter: "Q1 22", fcf: 78, capex: 32 },
    { quarter: "Q2 22", fcf: 82, capex: 28 },
    { quarter: "Q3 22", fcf: 91, capex: 35 },
    { quarter: "Q4 22", fcf: 95, capex: 42 },
    { quarter: "Q1 23", fcf: 98, capex: 38 },
    { quarter: "Q2 23", fcf: 102, capex: 44 },
    { quarter: "Q3 23", fcf: 108, capex: 40 },
    { quarter: "Q4 23", fcf: 104, capex: 41 },
];

const keyMetrics = [
    { metric: "EBITDA Margin", value: "18.4%", prev: "17.2%", trend: "up", status: "ok" },
    { metric: "D/E Ratio", value: "1.42x", prev: "1.51x", trend: "down", status: "ok" },
    { metric: "Current Ratio", value: "2.1x", prev: "2.0x", trend: "up", status: "ok" },
    { metric: "ROE", value: "15.8%", prev: "14.6%", trend: "up", status: "ok" },
    { metric: "ROA", value: "8.0%", prev: "7.2%", trend: "up", status: "ok" },
    { metric: "Cobertura Intereses", value: "4.8x", prev: "4.2x", trend: "up", status: "ok" },
    { metric: "FCF Yield", value: "8.6%", prev: "8.2%", trend: "up", status: "ok" },
    { metric: "Deuda Neta/EBITDA", value: "2.7x", prev: "2.9x", trend: "down", status: "ok" },
];

export default function FinancialAnalysisPage() {
    const { id } = useParams<{ id: string }>();
    const company = companies.find((c) => c.id === id) ?? companies[0];

    return (
        <div className="flex flex-col gap-6">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                <Link href="/empresas" className="hover:text-[#123B6D]">Empresas</Link>
                <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                <Link href={`/empresas/${id}`} className="hover:text-[#123B6D]">{company.tradeName ?? company.legalName}</Link>
                <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                <span className="text-[#1A1A1A] font-medium">Análisis Financiero</span>
            </div>

            {/* Page header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold text-[#1A1A1A]">Análisis Financiero</h1>
                    <p className="text-sm text-[#6B7280]">{company.legalName} · Reporte Anual Consolidado 2023</p>
                </div>
                <div className="bg-[#1E7F5C]/10 border border-[#1E7F5C]/30 rounded-[8px] px-4 py-2">
                    <p className="text-xs text-[#6B7280]">Score Financiero</p>
                    <p className="text-2xl font-bold text-[#1E7F5C]">{company.scores.financial.toFixed(1)}</p>
                </div>
            </div>

            {/* KPI Strip */}
            <div className="grid grid-cols-4 gap-4">
                <div className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-4">
                    <p className="text-xs text-[#6B7280] uppercase tracking-wide">EBITDA Margin</p>
                    <p className="text-3xl font-semibold text-[#1A1A1A] mt-1">18.4%</p>
                    <p className="text-xs text-[#1E7F5C] mt-1">▲ vs. Período anterior (17.2%)</p>
                </div>
                <div className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-4">
                    <p className="text-xs text-[#6B7280] uppercase tracking-wide">D/E Ratio</p>
                    <p className="text-3xl font-semibold text-[#1A1A1A] mt-1">1.42x</p>
                    <p className="text-xs text-[#1E7F5C] mt-1">Límite: 2.50x · Estado: Saludable</p>
                </div>
                <div className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-4">
                    <p className="text-xs text-[#6B7280] uppercase tracking-wide">Current Ratio</p>
                    <p className="text-3xl font-semibold text-[#1A1A1A] mt-1">2.1x</p>
                    <p className="text-xs text-[#1E7F5C] mt-1">Liquidez saludable a corto plazo</p>
                </div>
                <div className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-4">
                    <p className="text-xs text-[#6B7280] uppercase tracking-wide">ROE</p>
                    <p className="text-3xl font-semibold text-[#1A1A1A] mt-1">15.8%</p>
                    <p className="text-xs text-[#6B7280] mt-1">Retorno sobre Capital Contable</p>
                </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-12 gap-4">
                {/* Ingresos vs EBITDA */}
                <div className="col-span-8 bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-6">
                    <h4 className="text-base font-semibold text-[#1A1A1A]">Ingresos vs EBITDA</h4>
                    <p className="text-xs text-[#6B7280] mb-4">Evolución histórica 5 años (M USD)</p>
                    <ResponsiveContainer width="100%" height={240}>
                        <ComposedChart data={incomeData} margin={{ top: 0, right: 16, left: -16, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                            <XAxis dataKey="year" tick={{ fontSize: 11, fill: "#6B7280" }} />
                            <YAxis yAxisId="left" tick={{ fontSize: 11, fill: "#6B7280" }} />
                            <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: "#6B7280" }} />
                            <Tooltip contentStyle={{ fontSize: 12, border: "1px solid #E5E7EB", borderRadius: 6 }} />
                            <Legend wrapperStyle={{ fontSize: 11 }} />
                            <Bar yAxisId="left" dataKey="ingresos" fill="#123B6D" fillOpacity={0.8} name="Ingresos M USD" />
                            <Line yAxisId="right" type="monotone" dataKey="ebitda" stroke="#1E7F5C" strokeWidth={2.5} name="EBITDA M USD" dot={{ r: 3 }} />
                        </ComposedChart>
                    </ResponsiveContainer>
                </div>

                {/* Capital Structure */}
                <div className="col-span-4 bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-6">
                    <h4 className="text-base font-semibold text-[#1A1A1A]">Estructura de Capital</h4>
                    <p className="text-xs text-[#6B7280] mb-2">Composición Deuda vs Equity</p>
                    <ResponsiveContainer width="100%" height={160}>
                        <PieChart>
                            <Pie data={capitalData} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={2} dataKey="value">
                                {capitalData.map((entry, i) => (
                                    <Cell key={i} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip formatter={(v: unknown) => `$${v}M`} contentStyle={{ fontSize: 12, border: "1px solid #E5E7EB", borderRadius: 6 }} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="flex flex-col gap-1.5 mt-1">
                        {capitalData.map((item) => (
                            <div key={item.name} className="flex items-center justify-between text-xs">
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                                    <span className="text-[#6B7280]">{item.name}</span>
                                </div>
                                <span className="font-semibold text-[#1A1A1A]">${item.value}M</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* FCF Chart */}
            <div className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-6">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h4 className="text-base font-semibold text-[#1A1A1A]">Flujo de Caja (FCF)</h4>
                        <p className="text-xs text-[#6B7280]">Disponibilidad de efectivo trimestral</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="text-right">
                            <p className="text-xs text-[#6B7280]">Net Cash Flow</p>
                            <p className="text-lg font-semibold text-[#1E7F5C]">+$12.4M</p>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-[#6B7280]">CAPEX</p>
                            <p className="text-lg font-semibold text-[#1A1A1A]">$4.1M</p>
                        </div>
                    </div>
                </div>
                <ResponsiveContainer width="100%" height={180}>
                    <AreaChart data={cashflowData} margin={{ top: 0, right: 16, left: -16, bottom: 0 }}>
                        <defs>
                            <linearGradient id="fcfGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#123B6D" stopOpacity={0.2} />
                                <stop offset="95%" stopColor="#123B6D" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                        <XAxis dataKey="quarter" tick={{ fontSize: 11, fill: "#6B7280" }} />
                        <YAxis tick={{ fontSize: 11, fill: "#6B7280" }} />
                        <Tooltip contentStyle={{ fontSize: 12, border: "1px solid #E5E7EB", borderRadius: 6 }} />
                        <Legend wrapperStyle={{ fontSize: 11 }} />
                        <Area type="monotone" dataKey="fcf" name="FCF (M USD)" stroke="#123B6D" fill="url(#fcfGradient)" strokeWidth={2} />
                        <Bar dataKey="capex" name="CAPEX (M USD)" fill="#B38F00" fillOpacity={0.7} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            {/* Key Metrics Table */}
            <div className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100">
                    <h4 className="text-base font-semibold text-[#1A1A1A]">Métricas Clave</h4>
                </div>
                <table className="w-full">
                    <thead>
                        <tr className="bg-[#F5F7FA] border-b border-gray-200">
                            {["Métrica", "Valor Actual", "Período Anterior", "Variación"].map((h) => (
                                <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wide">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {keyMetrics.map((metric) => (
                            <tr key={metric.metric} className="border-b border-gray-100 hover:bg-blue-50/30" style={{ height: 48 }}>
                                <td className="px-6 py-3 text-sm font-medium text-[#1A1A1A]">{metric.metric}</td>
                                <td className="px-6 py-3 text-sm font-semibold text-[#123B6D]">{metric.value}</td>
                                <td className="px-6 py-3 text-sm text-[#6B7280]">{metric.prev}</td>
                                <td className="px-6 py-3">
                                    <span className={`text-xs font-medium ${metric.trend === "up" ? "text-[#1E7F5C]" : "text-[#1E7F5C]"}`}>
                                        {metric.trend === "up" ? "▲ Mejora" : "▼ Mejora"}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
