"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        // Simulate auth — in production replace with NextAuth
        await new Promise((r) => setTimeout(r, 1000));
        if (email && password) {
            router.push("/dashboard");
        } else {
            setError("Por favor ingresa tus credenciales.");
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-[420px] mx-4">
            {/* Card */}
            <div
                className="bg-white rounded-[8px] p-8 flex flex-col gap-6"
                style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.07)" }}
            >
                {/* Logo */}
                <div className="flex flex-col items-center gap-1 pb-2 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                        <div
                            className="w-8 h-8 rounded flex items-center justify-center"
                            style={{ backgroundColor: "#0B1F3B" }}
                        >
                            <span className="text-white font-bold text-xs">SX</span>
                        </div>
                        <span className="text-[#0B1F3B] font-bold text-xl tracking-tight">
                            STRATYX
                        </span>
                    </div>
                    <span className="text-[#6B7280] text-xs">Risk Intelligence Platform</span>
                </div>

                {/* Title */}
                <div className="text-center">
                    <h2 className="text-2xl font-semibold text-[#1A1A1A]">Acceso Institucional</h2>
                    <p className="text-xs text-[#6B7280] mt-1">
                        Plataforma de análisis de riesgo empresarial
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-[#1A1A1A] mb-1">
                            Correo electrónico
                        </label>
                        <input
                            type="email"
                            placeholder="usuario@institución.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full h-10 px-3 border border-gray-300 rounded-[6px] text-sm text-[#1A1A1A] bg-white focus:outline-none focus:ring-2 focus:ring-[#123B6D] focus:border-transparent transition"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium text-[#1A1A1A] mb-1">
                            Contraseña
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full h-10 px-3 pr-10 border border-gray-300 rounded-[6px] text-sm text-[#1A1A1A] bg-white focus:outline-none focus:ring-2 focus:ring-[#123B6D] focus:border-transparent transition"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#1A1A1A]"
                            >
                                <span className="material-symbols-outlined text-[18px]">
                                    {showPassword ? "visibility_off" : "visibility"}
                                </span>
                            </button>
                        </div>
                    </div>

                    {/* Remember */}
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={remember}
                            onChange={(e) => setRemember(e.target.checked)}
                            className="w-4 h-4 rounded border-gray-300 accent-[#123B6D]"
                        />
                        <span className="text-xs text-[#6B7280]">Mantener sesión activa</span>
                    </label>

                    {/* Error */}
                    {error && (
                        <p className="text-xs text-[#9B1C1C] bg-[#FEF2F2] px-3 py-2 rounded">
                            {error}
                        </p>
                    )}

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full h-10 rounded-[6px] text-sm font-semibold text-white transition disabled:opacity-60"
                        style={{ backgroundColor: "#123B6D" }}
                    >
                        {loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                Iniciando sesión...
                            </span>
                        ) : (
                            "Iniciar Sesión"
                        )}
                    </button>
                </form>

                {/* Footer link */}
                <div className="text-center">
                    <Link
                        href="/forgot-password"
                        className="text-xs text-[#123B6D] hover:underline"
                    >
                        ¿Olvidaste tu contraseña?
                    </Link>
                </div>
            </div>

            <p className="text-center text-[10px] text-[#6B7280] mt-4">
                © 2026 STRATYX Risk Intelligence · Uso exclusivamente institucional
            </p>
        </div>
    );
}
