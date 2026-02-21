"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
    { label: "Dashboard", href: "/dashboard", icon: "dashboard" },
    { label: "Empresas", href: "/empresas", icon: "business" },
    { label: "Nueva Evaluación", href: "/empresas/nueva", icon: "add_circle" },
    { label: "Simulador", href: "/simulador", icon: "science" },
    { label: "Comparador", href: "/comparador", icon: "compare" },
    { label: "Alertas", href: "/alertas", icon: "notifications_active" },
];

const bottomItems = [
    { label: "Administración", href: "/admin", icon: "manage_accounts" },
    { label: "Config. Scoring", href: "/scoring", icon: "tune" },
];

export function Sidebar() {
    const pathname = usePathname();

    const isActive = (href: string) =>
        pathname === href || (href !== "/" && pathname.startsWith(href));

    return (
        <aside
            className="fixed inset-y-0 left-0 z-40 flex flex-col"
            style={{ width: 240, backgroundColor: "#0B1F3B" }}
        >
            {/* Logo */}
            <div className="flex flex-col gap-0.5 px-6 pt-6 pb-4">
                <span className="text-white font-bold text-xl tracking-tight">STRATYX</span>
                <span className="text-white/50 text-xs font-medium">Risk Intelligence</span>
            </div>

            {/* Main navigation */}
            <div className="px-3 mt-2 flex-1">
                <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-white/30">
                    Plataforma
                </p>
                <nav className="flex flex-col gap-0.5">
                    {navItems.map((item) => {
                        const active = isActive(item.href);
                        return (
                            <Link key={item.href} href={item.href}>
                                <div
                                    className={cn(
                                        "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-all cursor-pointer",
                                        active
                                            ? "bg-white/15 text-white border-l-2 border-blue-400"
                                            : "text-white/60 hover:text-white hover:bg-white/8"
                                    )}
                                >
                                    <span className="material-symbols-outlined text-[18px] leading-none">
                                        {item.icon}
                                    </span>
                                    <span className="font-medium">{item.label}</span>
                                </div>
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {/* Bottom navigation */}
            <div className="px-3 pb-4 border-t border-white/10 pt-3">
                <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-white/30">
                    Sistema
                </p>
                <nav className="flex flex-col gap-0.5">
                    {bottomItems.map((item) => {
                        const active = isActive(item.href);
                        return (
                            <Link key={item.href} href={item.href}>
                                <div
                                    className={cn(
                                        "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-all cursor-pointer",
                                        active
                                            ? "bg-white/15 text-white border-l-2 border-blue-400"
                                            : "text-white/60 hover:text-white hover:bg-white/8"
                                    )}
                                >
                                    <span className="material-symbols-outlined text-[18px] leading-none">
                                        {item.icon}
                                    </span>
                                    <span className="font-medium">{item.label}</span>
                                </div>
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {/* Version */}
            <div className="px-6 pb-4">
                <p className="text-white/20 text-[10px]">STRATYX v2.4 · Licencia Profesional</p>
            </div>
        </aside>
    );
}
