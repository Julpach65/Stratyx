import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

export function AppShell({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-[#F5F7FA]">
            <Sidebar />
            <Header />
            <main
                className="pt-[72px] min-h-screen"
                style={{ marginLeft: 240 }}
            >
                <div className="max-w-[1440px] px-8 py-8 mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
