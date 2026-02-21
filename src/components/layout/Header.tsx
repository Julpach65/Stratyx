"use client";
import { usePathname } from "next/navigation";

const pageTitles: Record<string, string> = {
    "/dashboard": "Dashboard",
    "/empresas": "Empresas Evaluadas",
    "/empresas/nueva": "Nueva Evaluación",
    "/simulador": "Simulador de Escenarios",
    "/comparador": "Comparador de Empresas",
    "/alertas": "Centro de Alertas",
    "/admin": "Administración del Sistema",
    "/scoring": "Configuración del Modelo de Scoring",
};

export function Header() {
    const pathname = usePathname();
    const title = pageTitles[pathname] ?? "STRATYX";

    return (
        <header
            className="fixed top-0 right-0 z-30 flex items-center justify-between px-8 bg-white"
            style={{
                left: 240,
                height: 72,
                boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
            }}
        >
            <div>
                <h2 className="text-xl font-semibold text-[#1A1A1A] leading-tight">{title}</h2>
            </div>

            <div className="flex items-center gap-4">
                {/* Notifications */}
                <button className="relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition">
                    <span className="material-symbols-outlined text-[20px] text-[#6B7280]">
                        notifications
                    </span>
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#9B1C1C] rounded-full" />
                </button>

                {/* User */}
                <div className="flex items-center gap-3 cursor-pointer">
                    <div className="flex flex-col items-end">
                        <span className="text-sm font-medium text-[#1A1A1A]">Carlos Mendez</span>
                        <span className="text-xs text-[#6B7280]">Analista Senior</span>
                    </div>
                    <div className="w-9 h-9 rounded-full flex items-center justify-center font-semibold text-sm text-white" style={{ backgroundColor: "#123B6D" }}>
                        CM
                    </div>
                </div>
            </div>
        </header>
    );
}
