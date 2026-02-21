import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: "class",
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                institutional: {
                    blue: "#0B1F3B",
                    corporate: "#123B6D",
                },
                neutral: {
                    white: "#FFFFFF",
                    light: "#F5F7FA",
                    medium: "#6B7280",
                    dark: "#1A1A1A",
                },
                risk: {
                    low: "#1E7F5C",
                    medium: "#B38F00",
                    high: "#9B1C1C",
                    "low-bg": "#ECFDF5",
                    "medium-bg": "#FFFBEB",
                    "high-bg": "#FEF2F2",
                },
                sidebar: "#0B1F3B",
                header: "#FFFFFF",
                background: "#F5F7FA",
                card: "#FFFFFF",
                border: "#E5E7EB",
                muted: "#6B7280",
                primary: {
                    DEFAULT: "#123B6D",
                    foreground: "#FFFFFF",
                },
                secondary: {
                    DEFAULT: "#FFFFFF",
                    foreground: "#123B6D",
                },
                destructive: {
                    DEFAULT: "#9B1C1C",
                    foreground: "#FFFFFF",
                },
                accent: {
                    DEFAULT: "#F5F7FA",
                    foreground: "#1A1A1A",
                },
                ring: "#123B6D",
            },
            fontFamily: {
                sans: ["IBM Plex Sans", "ui-sans-serif", "system-ui"],
            },
            spacing: {
                sidebar: "240px",
                header: "72px",
            },
            boxShadow: {
                card: "0 2px 8px rgba(0,0,0,0.05)",
                header: "0 1px 4px rgba(0,0,0,0.08)",
            },
            borderRadius: {
                card: "8px",
                badge: "4px",
                button: "6px",
            },
            maxWidth: {
                content: "1440px",
            },
        },
    },
    plugins: [],
};

export default config;
