import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, ArrowUpRight, ChevronRight, PieChart, Calendar, Maximize2, Minimize2 } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"

interface DrillDownItem {
    label: string
    value: string
    sub_items?: DrillDownItem[]
}

interface DrillDownBlock {
    title: string
    items: DrillDownItem[]
}

interface ROAData {
    report_date: string
    net_income: number
    total_assets: number
    roa_percentage: number
    drill_down?: {
        sections: DrillDownBlock[]
    }
}

interface ROAWidgetProps {
    filterContext?: {
        year: string
        period?: string
    }
}

export function ROAWidget({ filterContext }: ROAWidgetProps) {
    const [data, setData] = useState<ROAData | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [isMaximized, setIsMaximized] = useState(false)
    const [selectedItem, setSelectedItem] = useState<DrillDownItem | null>(null)

    useEffect(() => {
        async function fetchData() {
            setLoading(true)
            try {
                const response = await fetch('/data/roa_summary.json')
                if (!response.ok) throw new Error('Failed to fetch data')
                const jsonData = await response.json()

                if (Array.isArray(jsonData) && jsonData.length > 0) {
                    setData(jsonData[0])
                    // Set initial selected item if available
                    if (jsonData[0].drill_down?.sections?.length > 0 && jsonData[0].drill_down.sections[0].items.length > 0) {
                        setSelectedItem(jsonData[0].drill_down.sections[0].items[0])
                    }
                } else {
                    setError("No data available")
                }
            } catch (err) {
                setError("Error loading ROA")
                console.error(err)
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [])

    const CardContentRender = (
        <Card className={`group relative h-full flex flex-col shadow-sm transition-all duration-300 border-zinc-200 dark:border-zinc-800 ${data?.drill_down ? 'cursor-pointer hover:shadow-md hover:border-primary/50' : ''}`}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="space-y-1">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Return on Assets (ROA)</CardTitle>
                    <CardDescription className="text-[10px] uppercase font-bold tracking-tighter opacity-70 group-hover:opacity-100 transition-opacity">Profitability Intensity</CardDescription>
                </div>
                <div className="p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-full group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/40 transition-colors">
                    <TrendingUp className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                </div>
            </CardHeader>
            <CardContent className="flex-1">
                {loading ? (
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Skeleton className="h-8 w-24" />
                            <Skeleton className="h-4 w-16" />
                        </div>
                        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-10 w-full" />
                        </div>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-bold tracking-tight text-foreground">
                                {data?.roa_percentage}%
                            </span>
                            <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-500 flex items-center">
                                <ArrowUpRight className="h-4 w-4 mr-0.5" />
                                4.5%
                            </span>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                            <div className="space-y-1">
                                <p className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">Net Income</p>
                                <p className="text-sm font-bold flex items-center text-zinc-700 dark:text-zinc-300">
                                    <span className="text-[10px] text-zinc-400 mr-1 font-normal">ZMW</span>
                                    {data?.net_income.toLocaleString()}
                                </p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">Total Assets</p>
                                <p className="text-sm font-bold flex items-center text-zinc-700 dark:text-zinc-300">
                                    <span className="text-[10px] text-zinc-400 mr-1 font-normal">ZMW</span>
                                    {(data?.total_assets! / 1000000).toFixed(1)}M
                                </p>
                            </div>
                        </div>

                        {data?.drill_down && (
                            <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <ChevronRight className="h-4 w-4 text-primary" />
                            </div>
                        )}
                    </div>
                )}
            </CardContent>
            {filterContext && (
                <CardFooter className="py-3 bg-zinc-50/50 dark:bg-zinc-900/50 border-t flex items-center justify-between">
                    <Badge variant="outline" className="text-[10px] px-2 h-5 font-medium bg-background gap-1">
                        <Calendar className="h-3 w-3" />
                        FY {filterContext.year}
                    </Badge>
                    {filterContext.period && filterContext.period !== 'All' && (
                        <Badge variant="secondary" className="text-[10px] px-2 h-5 font-medium">
                            {filterContext.period}
                        </Badge>
                    )}
                </CardFooter>
            )}
        </Card>
    )

    if (error) {
        return (
            <Card className="border-destructive/50 shadow-sm opacity-80 h-full">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Return on Assets</CardTitle>
                    <PieChart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-sm text-destructive font-medium bg-destructive/10 p-3 rounded-lg border border-destructive/20">{error}</div>
                </CardContent>
            </Card>
        )
    }

    if (!data?.drill_down) {
        return CardContentRender
    }

    return (
        <Sheet onOpenChange={(open) => !open && setIsMaximized(false)}>
            <SheetTrigger asChild>
                <div className="h-full">
                    {CardContentRender}
                </div>
            </SheetTrigger>
            <SheetContent className={cn(
                "w-full overflow-hidden flex flex-col transition-all duration-300 ease-in-out p-0 gap-0",
                isMaximized ? "max-w-[100vw] sm:max-w-[100vw] h-screen" : "sm:max-w-md"
            )}>
                <div className="p-6 pb-2 border-b">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <div className="p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg text-emerald-600">
                                <TrendingUp className="h-5 w-5" />
                            </div>
                            <SheetTitle className="text-xl">Return on Assets (ROA)</SheetTitle>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setIsMaximized(!isMaximized)}
                            className="h-8 w-8 text-muted-foreground hover:text-foreground mr-8"
                        >
                            {isMaximized ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                        </Button>
                    </div>
                    <SheetDescription className="text-left mb-4">
                        Financial statement breakdown contributing to {data.roa_percentage}% ROA.
                    </SheetDescription>

                    {filterContext && (
                        <div className="flex items-center justify-between py-2 border-t border-zinc-100 dark:border-zinc-800">
                            <Badge variant="outline" className="text-[10px] px-2 h-5 font-medium gap-1">
                                <Calendar className="h-3 w-3" />
                                FY {filterContext.year}
                            </Badge>
                            {filterContext.period && filterContext.period !== 'All' && (
                                <Badge variant="secondary" className="text-[10px] px-2 h-5 font-medium">
                                    {filterContext.period}
                                </Badge>
                            )}
                        </div>
                    )}
                </div>

                <div className={cn(
                    "flex-1 overflow-auto",
                    isMaximized ? "flex" : "block"
                )}>
                    {/* Left Pane (Level 2) - 30% width in Maximized mode */}
                    <div className={cn(
                        "p-6 space-y-8 overflow-y-auto border-r border-zinc-100 dark:border-zinc-800",
                        isMaximized ? "w-[30%] bg-zinc-50/50 dark:bg-zinc-900/50" : "w-full"
                    )}>
                        {/* Primary Highlight */}
                        <div className="p-6 bg-emerald-50/30 dark:bg-emerald-900/10 rounded-2xl border border-emerald-100 dark:border-emerald-900/30">
                            <p className="text-sm font-medium text-emerald-800 dark:text-emerald-400 uppercase tracking-widest mb-1">Efficiency Ratio</p>
                            <div className="flex items-baseline gap-2">
                                <span className="text-4xl font-bold text-emerald-700 dark:text-emerald-300 tracking-tight">{data.roa_percentage}%</span>
                                <span className="text-sm font-semibold text-emerald-600 flex items-center">
                                    <ArrowUpRight className="h-4 w-4" />
                                    4.5% vs Q3
                                </span>
                            </div>
                        </div>

                        {/* Granular Sections */}
                        {data.drill_down.sections.map((section, sIdx) => (
                            <div key={sIdx} className="space-y-4">
                                <h4 className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.2em] px-1">
                                    {section.title}
                                </h4>
                                <div className="grid gap-3">
                                    {section.items.map((item, iIdx) => (
                                        <div
                                            key={iIdx}
                                            onClick={() => isMaximized && setSelectedItem(item)}
                                            className={cn(
                                                "flex items-center justify-between p-4 rounded-xl border transition-all duration-200 shadow-sm cursor-pointer",
                                                isMaximized && selectedItem === item
                                                    ? "bg-emerald-600 text-white border-emerald-600 ring-2 ring-emerald-600/20"
                                                    : "bg-card/50 hover:bg-zinc-50 dark:hover:bg-zinc-900 text-zinc-600 dark:text-zinc-400"
                                            )}
                                        >
                                            <span className={cn("text-sm font-medium", isMaximized && selectedItem === item ? "text-emerald-50" : "")}>{item.label}</span>
                                            <span className={cn("font-bold", isMaximized && selectedItem === item ? "text-white" : "text-zinc-900 dark:text-zinc-100")}>{item.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right Pane (Level 3) - 70% width, ONLY visible in Maximized mode */}
                    {isMaximized && (
                        <div className="w-[70%] bg-background p-8 overflow-y-auto">
                            {selectedItem ? (
                                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                                    <div className="flex items-center justify-between pb-6 border-b">
                                        <div>
                                            <h3 className="text-2xl font-bold text-foreground mb-1">{selectedItem.label}</h3>
                                            <p className="text-muted-foreground">Detailed breakdown and composition analysis</p>
                                        </div>
                                        <div className="text-3xl font-bold text-emerald-600">{selectedItem.value}</div>
                                    </div>

                                    {selectedItem.sub_items && selectedItem.sub_items.length > 0 ? (
                                        <div className="grid grid-cols-2 gap-4">
                                            {selectedItem.sub_items.map((subItem, idx) => (
                                                <div key={idx} className="p-5 rounded-xl border bg-card hover:shadow-md transition-shadow">
                                                    <p className="text-sm font-medium text-muted-foreground mb-2">{subItem.label}</p>
                                                    <p className="text-xl font-bold text-foreground">{subItem.value}</p>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="flex items-center justify-center h-64 text-muted-foreground border-2 border-dashed rounded-xl">
                                            No detailed breakdown available for this metric
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                                    <div className="p-4 bg-emerald-50 dark:bg-emerald-900/10 rounded-full mb-4">
                                        <ArrowUpRight className="h-8 w-8 opacity-50 text-emerald-600" />
                                    </div>
                                    <p className="text-lg font-medium">Select a metric from the left to view details</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </SheetContent>
        </Sheet>
    )
}
