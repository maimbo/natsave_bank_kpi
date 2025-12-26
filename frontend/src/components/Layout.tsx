import {
    Zap,
    LayoutDashboard,
    FileInput,
    Workflow,
    BarChart2,
    TrendingUp,
    FileText
} from "lucide-react"

export function Layout({ children }: { children: React.ReactNode }) {
    // Mock active state for visual demonstration, practically this would use routing location
    const activePath = "Dashboard";

    const menuItems = [
        { name: "Dashboard", icon: LayoutDashboard, href: "#" },
        { name: "Data Capture", icon: FileInput, href: "#" },
        { name: "Automations", icon: Workflow, href: "#" },
        { name: "Stats", icon: BarChart2, href: "#" },
        { name: "Analysis", icon: TrendingUp, href: "#" },
        { name: "Reports", icon: FileText, href: "#" },
    ];

    return (
        <div className="flex h-screen bg-zinc-50 dark:bg-zinc-950 text-foreground font-sans">
            {/* Sidebar */}
            <aside className="w-72 border-r bg-card flex flex-col shadow-sm z-10">
                <div className="h-16 flex items-center px-6 border-b">
                    <div className="flex items-center gap-2 text-primary">
                        <div className="p-1.5 bg-primary rounded-lg text-primary-foreground">
                            <Zap className="h-5 w-5 fill-current" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-foreground">Bank KPI</span>
                    </div>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-1">
                    <p className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                        Main Menu
                    </p>
                    {menuItems.map((item) => {
                        const isActive = activePath === item.name;
                        return (
                            <a
                                key={item.name}
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-2.5 rounded-md text-sm font-medium transition-all duration-200
                  ${isActive
                                        ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                                        : "text-muted-foreground hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-foreground"
                                    }`}
                            >
                                <item.icon className={`h-4 w-4 ${isActive ? "text-primary-foreground" : ""}`} />
                                {item.name}
                            </a>
                        )
                    })}
                </nav>

                <div className="p-4 border-t">
                    <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-zinc-100 dark:bg-zinc-900">
                        <div className="h-9 w-9 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                            MC
                        </div>
                        <div className="text-sm">
                            <p className="font-medium">Mubanga Chanda</p>
                            <p className="text-xs text-muted-foreground">mubanga.c@bank.zm</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden">
                <header className="h-16 flex items-center justify-between px-8 border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
                    <h1 className="text-lg font-semibold text-foreground">Dashboard Overview</h1>
                    <div className="flex items-center gap-4">
                        {/* Header Actions placeholder */}
                        <div className="h-8 w-8 rounded-full bg-zinc-200 dark:bg-zinc-800 animate-pulse"></div>
                        <div className="h-8 w-8 rounded-full bg-zinc-200 dark:bg-zinc-800 animate-pulse"></div>
                    </div>
                </header>
                <div className="flex-1 overflow-auto bg-zinc-50/50 dark:bg-zinc-950/50 p-8">
                    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500 slide-in-from-bottom-2">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    )
}
