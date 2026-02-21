"use client";
import { KpiCard } from "@/components/ui/KpiCard";
import { RiskBadge } from "@/components/ui/RiskBadge";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
} from "recharts";
import { companies, riskTrend } from "@/lib/mock-data";
import { formatCurrency, formatDate, scoreToRiskLevel } from "@/lib/utils";
import Link from "next/link";

const riskDistribution = [
    { name: "Bajo", value: 2, color: "#1E7F5C" },
    { name: "Medio", value: 4, color: "#B38F00" },
    { name: "Alto", value: 2, color: "#9B1C1C" },
];

const CHART_COLORS = {
    financial: "#123B6D",
    operational: "#B38F00",
    technological: "#9B1C1C",
    reputational: "#1E7F5C",
};

export default function DashboardPage() {
    const recentCompanies = companies.slice(0, 5);

    return (
        <div className="flex flex-col gap-6">
            {/* KPI Row */}
            <div className="grid grid-cols-4 gap-4">
                <KpiCard
                    label="Empresas Evaluadas"
                    value="247"
                    subtitle="Total en cartera"
                />
                <KpiCard
                    label="Riesgo Promedio"
                    value="72.4"
                    subtitle="Score ponderado"
                    valueColor="text-[#B38F00]"
                />
                <KpiCard
                    label="Alertas Activas"
                    value="18"
                    subtitle="Requieren atención"
                    valueColor="text-[#9B1C1C]"
                />
                <KpiCard
                    label="Evaluaciones Mes"
                    value="34"
                    subtitle="Febrero 2026"
                    valueColor="text-[#123B6D]"
                />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-12 gap-4">
                {/* Trend Chart */}
                <div className="col-span-8 bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-6">
                    <div className="mb-4">
                        <h4 className="text-base font-semibold text-[#1A1A1A]">Tendencia de Riesgo</h4>
                        <p className="text-xs text-[#6B7280]">Histórico de 6 meses por categoría</p>
                    </div>
                    <ResponsiveContainer width="100%" height={240}>
                        <LineChart data={riskTrend} margin={{ top: 0, right: 16, left: -16, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                            <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#6B7280" }} />
                            <YAxis domain={[50, 100]} tick={{ fontSize: 11, fill: "#6B7280" }} />
                            <Tooltip
                                contentStyle={{
                                    border: "1px solid #E5E7EB",
                                    borderRadius: "6px",
                                    fontSize: 12,
                                }}
                            />
                            <Legend wrapperStyle={{ fontSize: 11 }} />
                            <Line type="monotone" dataKey="financial" name="Financiero" stroke={CHART_COLORS.financial} strokeWidth={2} dot={false} />
                            <Line type="monotone" dataKey="operational" name="Operativo" stroke={CHART_COLORS.operational} strokeWidth={2} dot={false} />
                            <Line type="monotone" dataKey="technological" name="Tecnológico" stroke={CHART_COLORS.technological} strokeWidth={2} dot={false} />
                            <Line type="monotone" dataKey="reputational" name="Reputacional" stroke={CHART_COLORS.reputational} strokeWidth={2} dot={false} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* Donut Chart */}
                <div className="col-span-4 bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-6">
                    <div className="mb-4">
                        <h4 className="text-base font-semibold text-[#1A1A1A]">Distribución de Riesgo</h4>
                        <p className="text-xs text-[#6B7280]">Porcentaje total de cartera</p>
                    </div>
                    <ResponsiveContainer width="100%" height={180}>
                        <PieChart>
                            <Pie
                                data={riskDistribution}
                                cx="50%"
                                cy="50%"
                                innerRadius={50}
                                outerRadius={75}
                                paddingAngle={2}
                                dataKey="value"
                            >
                                {riskDistribution.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip
                                formatter={(value, name) => [`${value} empresas`, name]}
                                contentStyle={{ fontSize: 12, border: "1px solid #E5E7EB", borderRadius: 6 }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="flex flex-col gap-2 mt-2">
                        {riskDistribution.map((item) => (
                            <div key={item.name} className="flex items-center justify-between text-xs">
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                                    <span className="text-[#6B7280]">{item.name}</span>
                                </div>
                                <span className="font-semibold text-[#1A1A1A]">{item.value} empresas</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Recent Companies Table */}
            <div className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                    <div>
                        <h4 className="text-base font-semibold text-[#1A1A1A]">Empresas Recientes</h4>
                        <p className="text-xs text-[#6B7280]">Últimas empresas evaluadas</p>
                    </div>
                    <Link
                        href="/empresas"
                        className="text-xs font-medium text-[#123B6D] hover:underline flex items-center gap-1"
                    >
                        Ver todas
                        <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                    </Link>
                </div>
                <table className="w-full">
                    <thead>
                        <tr className="bg-[#F5F7FA] border-b border-gray-200">
                            <th className="px-6 py-3 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wide">Empresa</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wide">Industria</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wide">Score Global</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wide">Nivel Riesgo</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wide">Última Act.</th>
                        </tr>
                    </thead>
                    <tbody>
                        {recentCompanies.map((company) => (
                            <tr key={company.id} className="border-b border-gray-100 hover:bg-blue-50/30 transition-colors">
                                <td className="px-6 py-3" style={{ height: 48 }}>
                                    <Link href={`/empresas/${company.id}`} className="font-medium text-[#123B6D] hover:underline text-sm">
                                        {company.tradeName ?? company.legalName}
                                    </Link>
                                    <p className="text-xs text-[#6B7280]">{company.country}</p>
                                </td>
                                <td className="px-6 py-3 text-sm text-[#1A1A1A]">{company.industry}</td>
                                <td className="px-6 py-3">
                                    <span className="text-sm font-semibold text-[#123B6D]">{company.scores.global.toFixed(1)}</span>
                                </td>
                                <td className="px-6 py-3">
                                    <RiskBadge level={company.riskLevel} />
                                </td>
                                <td className="px-6 py-3 text-xs text-[#6B7280]">{formatDate(company.lastEvaluated)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
