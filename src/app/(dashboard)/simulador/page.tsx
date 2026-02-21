"use client";
import { useState, useMemo } from "react";
import {
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    Radar,
    ResponsiveContainer,
} from "recharts";

interface Factor {
    key: string;
    label: string;
    category: string;
    value: number;
    min: number;
    max: number;
    step: number;
    unit: string;
    inverted?: boolean; // higher = worse
}

const initialFactors: Factor[] = [
    { key: "ebitda_margin", label: "EBITDA Margin", category: "Financiero", value: 18.4, min: 0, max: 40, step: 0.5, unit: "%" },
    { key: "de_ratio", label: "D/E Ratio", category: "Financiero", value: 1.42, min: 0, max: 5, step: 0.05, unit: "x", inverted: true },
    { key: "current_ratio", label: "Current Ratio", category: "Financiero", value: 2.1, min: 0, max: 4, step: 0.05, unit: "x" },
    { key: "client_concentration", label: "Concentración Clientes Top-3", category: "Operativo", value: 38, min: 10, max: 80, step: 1, unit: "%", inverted: true },
    { key: "employee_rotacion", label: "Rotación de Personal", category: "Operativo", value: 12, min: 0, max: 50, step: 1, unit: "%", inverted: true },
    { key: "cyber_score", label: "Nivel Ciberseguridad", category: "Tecnológico", value: 68, min: 0, max: 100, step: 1, unit: "/100" },
    { key: "esg_score", label: "Score ESG", category: "Reputacional", value: 72, min: 0, max: 100, step: 1, unit: "/100" },
];

function computeScore(factors: Factor[]): { global: number; financial: number; operational: number; technological: number; reputational: number } {
    const fin = factors.filter((f) => f.category === "Financiero");
    const ops = factors.filter((f) => f.category === "Operativo");
    const tech = factors.filter((f) => f.category === "Tecnológico");
    const rep = factors.filter((f) => f.category === "Reputacional");

    const normalize = (f: Factor) => {
        const pct = (f.value - f.min) / (f.max - f.min);
        return f.inverted ? (1 - pct) * 100 : pct * 100;
    };

    const avg = (arr: Factor[]) => arr.reduce((s, f) => s + normalize(f), 0) / arr.length;

    const financial = Math.min(100, Math.max(0, avg(fin)));
    const operational = Math.min(100, Math.max(0, avg(ops)));
    const technological = Math.min(100, Math.max(0, avg(tech)));
    const reputational = Math.min(100, Math.max(0, avg(rep)));
    const global = financial * 0.35 + operational * 0.25 + technological * 0.2 + reputational * 0.2;

    return { global, financial, operational, technological, reputational };
}

const BASE_SCORES = { global: 78.3, financial: 81.2, operational: 74.5, technological: 68.9, reputational: 88.5 };

export default function SimulatorPage() {
    const [factors, setFactors] = useState<Factor[]>(initialFactors);

    const scores = useMemo(() => computeScore(factors), [factors]);

    const updateFactor = (key: string, value: number) => {
        setFactors((prev) => prev.map((f) => (f.key === key ? { ...f, value } : f)));
    };

    const radarData = [
        { subject: "Financiero", escenario: scores.financial, base: BASE_SCORES.financial },
        { subject: "Operativo", escenario: scores.operational, base: BASE_SCORES.operational },
        { subject: "Tecnológico", escenario: scores.technological, base: BASE_SCORES.technological },
        { subject: "Reputacional", escenario: scores.reputational, base: BASE_SCORES.reputational },
    ];

    const categories = [...new Set(initialFactors.map((f) => f.category))];
    const delta = scores.global - BASE_SCORES.global;

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="text-3xl font-semibold text-[#1A1A1A]">Simulador de Escenarios</h1>
                <p className="text-sm text-[#6B7280] mt-1">
                    Ajusta las variables para ver el impacto en el score de riesgo
                </p>
            </div>

            <div className="grid grid-cols-12 gap-6">
                {/* Sliders Panel */}
                <div className="col-span-7 bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-6">
                    <h4 className="text-base font-semibold text-[#1A1A1A] mb-4">Variables del Escenario</h4>
                    <div className="flex flex-col gap-6">
                        {categories.map((cat) => (
                            <div key={cat}>
                                <p className="text-xs font-semibold uppercase tracking-wide text-[#6B7280] mb-3 border-b border-gray-100 pb-2">{cat}</p>
                                <div className="flex flex-col gap-4">
                                    {factors
                                        .filter((f) => f.category === cat)
                                        .map((factor) => (
                                            <div key={factor.key}>
                                                <div className="flex items-center justify-between mb-1">
                                                    <label className="text-sm font-medium text-[#1A1A1A]">{factor.label}</label>
                                                    <span className="text-sm font-semibold text-[#123B6D]">
                                                        {factor.value.toFixed(factor.step < 1 ? 2 : 1)}{factor.unit}
                                                    </span>
                                                </div>
                                                <input
                                                    type="range"
                                                    min={factor.min}
                                                    max={factor.max}
                                                    step={factor.step}
                                                    value={factor.value}
                                                    onChange={(e) => updateFactor(factor.key, parseFloat(e.target.value))}
                                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#123B6D]"
                                                />
                                                <div className="flex justify-between mt-0.5">
                                                    <span className="text-[10px] text-[#6B7280]">{factor.min}{factor.unit}</span>
                                                    <span className="text-[10px] text-[#6B7280]">{factor.max}{factor.unit}</span>
                                                </div>
                                            </div>
                                        ))}
                                </div>
                            </div>
                        ))}
                    </div>
                    <button
                        onClick={() => setFactors(initialFactors)}
                        className="mt-4 text-xs font-medium text-[#123B6D] hover:underline"
                    >
                        Restablecer valores base
                    </button>
                </div>

                {/* Results Panel */}
                <div className="col-span-5 flex flex-col gap-4">
                    {/* Projected Score */}
                    <div className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-6 text-center">
                        <p className="text-xs font-semibold uppercase tracking-wide text-[#6B7280] mb-2">Score Proyectado</p>
                        <p
                            className="text-7xl font-bold leading-none"
                            style={{
                                color: scores.global >= 80 ? "#1E7F5C" : scores.global >= 60 ? "#123B6D" : "#9B1C1C",
                            }}
                        >
                            {scores.global.toFixed(1)}
                        </p>
                        <div className={`flex items-center justify-center gap-1 mt-3 text-sm font-medium ${delta >= 0 ? "text-[#1E7F5C]" : "text-[#9B1C1C]"}`}>
                            <span>{delta >= 0 ? "▲" : "▼"} {Math.abs(delta).toFixed(1)} pts vs base</span>
                        </div>
                    </div>

                    {/* Category scores */}
                    <div className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-6">
                        <h4 className="text-sm font-semibold text-[#1A1A1A] mb-3">Scores por Categoría</h4>
                        <div className="flex flex-col gap-3">
                            {[
                                { label: "Financiero", score: scores.financial, base: BASE_SCORES.financial },
                                { label: "Operativo", score: scores.operational, base: BASE_SCORES.operational },
                                { label: "Tecnológico", score: scores.technological, base: BASE_SCORES.technological },
                                { label: "Reputacional", score: scores.reputational, base: BASE_SCORES.reputational },
                            ].map((item) => (
                                <div key={item.label}>
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-xs text-[#6B7280]">{item.label}</span>
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs text-[#6B7280]">Base: {item.base.toFixed(1)}</span>
                                            <span className="text-xs font-semibold text-[#123B6D]">{item.score.toFixed(1)}</span>
                                        </div>
                                    </div>
                                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full rounded-full"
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

                    {/* Radar */}
                    <div className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-6">
                        <h4 className="text-sm font-semibold text-[#1A1A1A] mb-2">Comparación Escenario vs Base</h4>
                        <ResponsiveContainer width="100%" height={200}>
                            <RadarChart data={radarData}>
                                <PolarGrid stroke="#E5E7EB" />
                                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: "#6B7280" }} />
                                <Radar name="Base" dataKey="base" stroke="#6B7280" fill="#6B7280" fillOpacity={0.1} strokeDasharray="4 2" />
                                <Radar name="Escenario" dataKey="escenario" stroke="#123B6D" fill="#123B6D" fillOpacity={0.2} strokeWidth={2} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}
