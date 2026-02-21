"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const STEPS = [
    { id: 1, label: "Información General", icon: "business" },
    { id: 2, label: "Datos Financieros", icon: "monitoring" },
    { id: 3, label: "Análisis Operativo", icon: "factory" },
    { id: 4, label: "Perfil Tecnológico", icon: "developer_board" },
    { id: 5, label: "Equipo Directivo", icon: "group" },
    { id: 6, label: "Aspecto Reputacional", icon: "verified" },
];

const industries = ["Manufactura", "Servicios Financieros", "Tecnología", "Capital de Riesgo", "Construcción", "Energía", "Farmacéutica", "Logística", "Retail", "Telecomunicaciones", "Agro", "Otro"];
const countries = ["México", "Colombia", "Brasil", "Argentina", "Chile", "Guatemala", "Perú", "Ecuador", "Venezuela", "Estados Unidos"];

export default function NuevaEmpresaPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        legalName: "",
        tradeName: "",
        taxId: "",
        country: "",
        industry: "",
        foundedYear: "",
        employeeCount: "",
        revenue: "",
        website: "",
        description: "",
        // Financial
        ebitdaMargin: "",
        deRatio: "",
        currentRatio: "",
        roe: "",
        // Operational
        clientConcentration: "",
        employeeRotation: "",
        operationalCountries: "",
        // Tech
        cyberScore: "",
        techDebt: "",
        mainProvider: "",
        // Executive
        ceoName: "",
        ceoTenure: "",
        boardSize: "",
        // Reputational
        esgScore: "",
        litigations: "",
    });

    const update = (field: string, value: string) =>
        setFormData((prev) => ({ ...prev, [field]: value }));

    const handleSubmit = async () => {
        // In production: POST to API
        router.push("/empresas");
    };

    return (
        <div className="flex flex-col gap-6 max-w-4xl">
            <div>
                <h1 className="text-3xl font-semibold text-[#1A1A1A]">Nueva Evaluación</h1>
                <p className="text-sm text-[#6B7280] mt-1">Registro y análisis estructural de empresa</p>
            </div>

            <div className="flex gap-6">
                {/* Vertical steps sidebar */}
                <div className="w-52 flex-shrink-0">
                    <div className="bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-4 flex flex-col gap-1">
                        {STEPS.map((s) => (
                            <button
                                key={s.id}
                                onClick={() => setStep(s.id)}
                                className={`flex items-center gap-3 px-3 py-2.5 rounded-[6px] text-sm text-left transition ${step === s.id
                                        ? "bg-[#0B1F3B] text-white"
                                        : s.id < step
                                            ? "text-[#1E7F5C] bg-[#ECFDF5]"
                                            : "text-[#6B7280] hover:bg-gray-50"
                                    }`}
                            >
                                <span className="material-symbols-outlined text-[16px] flex-shrink-0">{step > s.id ? "check_circle" : s.icon}</span>
                                <span className="font-medium leading-tight">{s.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Form content */}
                <div className="flex-1 bg-white rounded-[8px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-8">
                    {/* Progress bar */}
                    <div className="mb-6">
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-sm font-semibold text-[#1A1A1A]">
                                Paso {step} de {STEPS.length}: {STEPS[step - 1].label}
                            </p>
                            <p className="text-xs text-[#6B7280]">{Math.round((step / STEPS.length) * 100)}% completado</p>
                        </div>
                        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div
                                className="h-full rounded-full transition-all duration-300"
                                style={{ width: `${(step / STEPS.length) * 100}%`, backgroundColor: "#123B6D" }}
                            />
                        </div>
                    </div>

                    {/* Step 1 — General */}
                    {step === 1 && (
                        <div className="flex flex-col gap-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-[#1A1A1A] mb-1">Razón Social *</label>
                                    <input type="text" value={formData.legalName} onChange={(e) => update("legalName", e.target.value)} placeholder="Nombre legal completo" className="w-full h-10 px-3 border border-gray-300 rounded-[6px] text-sm focus:outline-none focus:ring-2 focus:ring-[#123B6D]" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#1A1A1A] mb-1">Nombre Comercial</label>
                                    <input type="text" value={formData.tradeName} onChange={(e) => update("tradeName", e.target.value)} placeholder="Nombre de marca" className="w-full h-10 px-3 border border-gray-300 rounded-[6px] text-sm focus:outline-none focus:ring-2 focus:ring-[#123B6D]" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#1A1A1A] mb-1">RFC / Tax ID</label>
                                    <input type="text" value={formData.taxId} onChange={(e) => update("taxId", e.target.value)} placeholder="ID fiscal" className="w-full h-10 px-3 border border-gray-300 rounded-[6px] text-sm focus:outline-none focus:ring-2 focus:ring-[#123B6D]" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#1A1A1A] mb-1">País *</label>
                                    <select value={formData.country} onChange={(e) => update("country", e.target.value)} className="w-full h-10 px-3 border border-gray-300 rounded-[6px] text-sm focus:outline-none focus:ring-2 focus:ring-[#123B6D] bg-white">
                                        <option value="">Seleccionar...</option>
                                        {countries.map((c) => <option key={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#1A1A1A] mb-1">Industria *</label>
                                    <select value={formData.industry} onChange={(e) => update("industry", e.target.value)} className="w-full h-10 px-3 border border-gray-300 rounded-[6px] text-sm focus:outline-none focus:ring-2 focus:ring-[#123B6D] bg-white">
                                        <option value="">Seleccionar...</option>
                                        {industries.map((i) => <option key={i}>{i}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#1A1A1A] mb-1">Año de Fundación</label>
                                    <input type="number" value={formData.foundedYear} onChange={(e) => update("foundedYear", e.target.value)} placeholder="Ej: 1998" className="w-full h-10 px-3 border border-gray-300 rounded-[6px] text-sm focus:outline-none focus:ring-2 focus:ring-[#123B6D]" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#1A1A1A] mb-1">Empleados</label>
                                    <input type="number" value={formData.employeeCount} onChange={(e) => update("employeeCount", e.target.value)} placeholder="Número de empleados" className="w-full h-10 px-3 border border-gray-300 rounded-[6px] text-sm focus:outline-none focus:ring-2 focus:ring-[#123B6D]" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#1A1A1A] mb-1">Ingresos Anuales (M USD)</label>
                                    <input type="number" value={formData.revenue} onChange={(e) => update("revenue", e.target.value)} placeholder="Ej: 1200" className="w-full h-10 px-3 border border-gray-300 rounded-[6px] text-sm focus:outline-none focus:ring-2 focus:ring-[#123B6D]" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-1">Sitio Web</label>
                                <input type="url" value={formData.website} onChange={(e) => update("website", e.target.value)} placeholder="https://empresa.com" className="w-full h-10 px-3 border border-gray-300 rounded-[6px] text-sm focus:outline-none focus:ring-2 focus:ring-[#123B6D]" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-1">Descripción de la empresa</label>
                                <textarea value={formData.description} onChange={(e) => update("description", e.target.value)} placeholder="Descripción breve de operaciones y modelo de negocio..." rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-[6px] text-sm focus:outline-none focus:ring-2 focus:ring-[#123B6D] resize-none" />
                            </div>
                        </div>
                    )}

                    {/* Step 2 — Financial */}
                    {step === 2 && (
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { field: "ebitdaMargin", label: "EBITDA Margin (%)", placeholder: "Ej: 18.4" },
                                { field: "deRatio", label: "D/E Ratio (x)", placeholder: "Ej: 1.42" },
                                { field: "currentRatio", label: "Current Ratio (x)", placeholder: "Ej: 2.1" },
                                { field: "roe", label: "ROE (%)", placeholder: "Ej: 15.8" },
                            ].map((f) => (
                                <div key={f.field}>
                                    <label className="block text-sm font-medium text-[#1A1A1A] mb-1">{f.label}</label>
                                    <input type="number" value={(formData as Record<string, string>)[f.field]} onChange={(e) => update(f.field, e.target.value)} placeholder={f.placeholder} className="w-full h-10 px-3 border border-gray-300 rounded-[6px] text-sm focus:outline-none focus:ring-2 focus:ring-[#123B6D]" />
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Steps 3-6: simplified */}
                    {step >= 3 && step <= 6 && (
                        <div className="flex flex-col items-center justify-center gap-4 py-12">
                            <span className="material-symbols-outlined text-6xl text-gray-200">{STEPS[step - 1].icon}</span>
                            <p className="text-[#1A1A1A] font-semibold text-lg">{STEPS[step - 1].label}</p>
                            <p className="text-[#6B7280] text-sm text-center max-w-sm">
                                Completa la información de {STEPS[step - 1].label.toLowerCase()} para calcular el score en esta dimensión.
                            </p>
                            <p className="text-xs text-[#6B7280] bg-gray-50 px-4 py-2 rounded border">
                                Formulario completo disponible en la implementación de producción
                            </p>
                        </div>
                    )}

                    {/* Navigation */}
                    <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
                        <button
                            onClick={() => step > 1 && setStep(step - 1)}
                            disabled={step === 1}
                            className="h-10 px-6 text-sm font-medium border border-gray-300 rounded-[6px] text-[#6B7280] hover:bg-gray-50 transition disabled:opacity-40"
                        >
                            Anterior
                        </button>
                        {step < STEPS.length ? (
                            <button
                                onClick={() => setStep(step + 1)}
                                className="h-10 px-6 text-sm font-semibold text-white rounded-[6px] transition"
                                style={{ backgroundColor: "#123B6D" }}
                            >
                                Continuar
                            </button>
                        ) : (
                            <button
                                onClick={handleSubmit}
                                className="h-10 px-6 text-sm font-semibold text-white rounded-[6px] transition"
                                style={{ backgroundColor: "#1E7F5C" }}
                            >
                                Crear Evaluación
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
