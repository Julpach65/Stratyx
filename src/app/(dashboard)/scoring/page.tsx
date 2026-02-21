"use client";
import { useState } from "react";
import { scoringVariables } from "@/lib/mock-data";
import type { RiskCategory } from "@/lib/types";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const CATEGORY_WEIGHTS = [
    { category: "financial" as RiskCategory, label: "Financiero", weight: 35, color: "#123B6D" },
    { category: "operational" as RiskCategory, label: "Operativo", weight: 25, color: "#B38F00" },
    { category: "technological" as RiskCategory, label: "Tecnológico", weight: 20, color: "#9B1C1C" },
    { category: "reputational" as RiskCategory, label: "Reputacional", weight: 20, color: "#1E7F5C" },
];

const CATEGORY_LABELS: Record<RiskCategory, string> = {
    financial: "Financiero",
    operational: "Operativo",
    technological: "Tecnológico",
    reputational: "Reputacional",
};

export default function ScoringConfigPage() {
    const [activeCategory, setActiveCategory] = useState<RiskCategory>("financial");
    const [variables, setVariables] = useState(scoringVariables);

    const categoryVars = variables.filter((v) => v.category === activeCategory);
    const categoryTotal = categoryVars.filter((v) => v.enabled).reduce((s, v) => s + v.weight, 0);

    const updateWeight = (id: string, weight: number) => {
        setVariables((prev) => prev.map((v) => (v.id === id ? { ...v, weight } : v)));
    };

    const toggleEnabled = (id: string) => {
        setVariables((prev) => prev.map((v) => (v.id === id ? { ...v, enabled: !v.enabled } : v)));
    };

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="text-3xl font-semibold text-[#1A1A1A]">Configuración del Modelo de Scoring</h1>
                <p className="text-sm text-[#6B7280] mt-1">Ajuste de pesos, variables y umbrales del motor de riesgo</p>
            </div>

            <div className="grid grid-cols-12 gap-6">
                {/* Category weights */}
                <div className="col-span-5 flex flex-col gap-4">
                    {/* Pie chart */}
                    <div className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-6">
                        <h4 className="text-base font-semibold text-[#1A1A1A] mb-2">Ponderación Global</h4>
                        <p className="text-xs text-[#6B7280] mb-4">Distribución entre categorías (%)</p>
                        <ResponsiveContainer width="100%" height={160}>
                            <PieChart>
                                <Pie data={CATEGORY_WEIGHTS} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={2} dataKey="weight">
                                    {CATEGORY_WEIGHTS.map((entry, i) => (
                                        <Cell key={i} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip formatter={(v) => `${v}%`} contentStyle={{ fontSize: 12, border: "1px solid #E5E7EB", borderRadius: 6 }} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="flex flex-col gap-2 mt-2">
                            {CATEGORY_WEIGHTS.map((cat) => (
                                <div key={cat.category} className="flex items-center justify-between text-xs">
                                    <div className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                                        <span className="text-[#6B7280]">{cat.label}</span>
                                    </div>
                                    <span className="font-semibold text-[#1A1A1A]">{cat.weight}%</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Category selector */}
                    <div className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-4">
                        <p className="text-xs font-semibold uppercase tracking-wide text-[#6B7280] mb-3">Categoría</p>
                        <div className="flex flex-col gap-1">
                            {CATEGORY_WEIGHTS.map((cat) => (
                                <button
                                    key={cat.category}
                                    onClick={() => setActiveCategory(cat.category)}
                                    className={`flex items-center justify-between px-3 py-2.5 rounded-[6px] text-sm font-medium transition ${activeCategory === cat.category
                                            ? "text-white"
                                            : "text-[#6B7280] hover:bg-gray-50"
                                        }`}
                                    style={activeCategory === cat.category ? { backgroundColor: cat.color } : {}}
                                >
                                    <span>{cat.label}</span>
                                    <span className="text-xs opacity-80">{cat.weight}%</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Variables table */}
                <div className="col-span-7 bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h4 className="text-base font-semibold text-[#1A1A1A]">Variables — {CATEGORY_LABELS[activeCategory]}</h4>
                            <p className="text-xs text-[#6B7280]">
                                Suma de pesos activos:{" "}
                                <span className={`font-semibold ${categoryTotal !== 100 ? "text-[#9B1C1C]" : "text-[#1E7F5C]"}`}>
                                    {categoryTotal}%
                                </span>{" "}
                                {categoryTotal !== 100 && "(debe ser 100%)"}
                            </p>
                        </div>
                        <button
                            className="h-8 px-3 text-xs font-medium text-white rounded-[6px]"
                            style={{ backgroundColor: "#123B6D" }}
                        >
                            + Agregar Variable
                        </button>
                    </div>

                    <div className="flex flex-col gap-3">
                        {categoryVars.map((variable) => (
                            <div
                                key={variable.id}
                                className={`border rounded-[6px] p-4 transition ${variable.enabled ? "border-gray-200" : "border-gray-100 opacity-50"}`}
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex items-start gap-3">
                                        <input
                                            type="checkbox"
                                            checked={variable.enabled}
                                            onChange={() => toggleEnabled(variable.id)}
                                            className="mt-1 w-4 h-4 accent-[#123B6D]"
                                        />
                                        <div>
                                            <p className="text-sm font-medium text-[#1A1A1A]">{variable.name}</p>
                                            <p className="text-xs text-[#6B7280]">{variable.description}</p>
                                            <div className="flex items-center gap-3 mt-1">
                                                <span className="text-[10px] text-[#6B7280]">
                                                    Umbral de alerta: <span className="font-medium text-[#B38F00]">{variable.threshold}</span>
                                                </span>
                                                <span className="text-[10px] text-[#6B7280]">Tipo: {variable.dataType}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-col items-end gap-1 flex-shrink-0">
                                        <p className="text-[10px] text-[#6B7280] uppercase tracking-wide">Peso</p>
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="number"
                                                value={variable.weight}
                                                min={0}
                                                max={100}
                                                disabled={!variable.enabled}
                                                onChange={(e) => updateWeight(variable.id, parseFloat(e.target.value) || 0)}
                                                className="w-16 h-8 text-center text-sm font-semibold border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#123B6D] disabled:bg-gray-50"
                                            />
                                            <span className="text-sm text-[#6B7280]">%</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
                        <p className="text-xs text-[#6B7280]">Cambios no guardados</p>
                        <div className="flex gap-2">
                            <button className="h-9 px-4 text-sm border border-gray-300 rounded-[6px] text-[#6B7280] hover:bg-gray-50 transition">
                                Descartar
                            </button>
                            <button className="h-9 px-4 text-sm text-white rounded-[6px] transition" style={{ backgroundColor: "#123B6D" }}>
                                Guardar Configuración
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
