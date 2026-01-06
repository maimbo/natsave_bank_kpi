import { useState } from "react"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Maximize2, Minimize2, TrendingUp, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"

interface RevenueData {
    month: string
    revenue: number
}

interface DrillDownItem {
    label: string
    value: string
    sub_items?: DrillDownItem[]
}

interface DrillDownBlock {
    title: string
    items: DrillDownItem[]
}

interface RevenueDetails {
    value: string
    change: string
    trend: 'up' | 'down' | 'neutral'
    drill_down: {
        sections: DrillDownBlock[]
    }
}

interface RevenueChartProps {
    data: RevenueData[]
    details?: RevenueDetails
    loading?: boolean
    filterContext?: {
        year: string
        period?: string
    }
}

export function RevenueChart({ data, details, loading, filterContext }: RevenueChartProps) {
    const [isMaximized, setIsMaximized] = useState(false)
    const [selectedItem, setSelectedItem] = useState<DrillDownItem | null>(null)

    // Set initial selected item if available
    if (details?.drill_down && !selectedItem && details.drill_down.sections.length > 0 && details.drill_down.sections[0].items.length > 0) {
        setSelectedItem(details.drill_down.sections[0].items[0])
    }

    const [selectedMonth, setSelectedMonth] = useState<string | null>(null)

    // Helper to generate variations based on month string (deterministic but varied)
    const getVariedValue = (baseValue: string, month: string | null) => {
        if (!month) return baseValue

        // Simple hash to make it deterministic for the same month/value pair
        const seed = month.length + baseValue.length;
        const monthIndex = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].indexOf(month);
        if (monthIndex === -1) return baseValue;

        // Variance factor: roughly +/- 15% mixed with month index
        const variance = 1 + (((monthIndex + seed) % 7) - 3) * 0.05;

        // Handle Currency (ZMW 12.5M, ZMW 1.2B)
        if (baseValue.includes('ZMW')) {
            const numberPart = parseFloat(baseValue.replace(/[^0-9.]/g, ''));
            if (isNaN(numberPart)) return baseValue;

            const newValue = numberPart * variance;
            // Naive suffix check, can be improved but robust enough for this mock data
            const suffix = baseValue.includes('B') ? 'B' : (baseValue.includes('M') ? 'M' : 'k');
            return `ZMW ${newValue.toFixed(1)}${suffix}`; // simplified format
        }

        // Handle Percentage (12.5%)
        if (baseValue.includes('%')) {
            const numberPart = parseFloat(baseValue.replace(/[^0-9.]/g, ''));
            if (isNaN(numberPart)) return baseValue;
            const newValue = numberPart * variance;
            return `${newValue.toFixed(1)}%`;
        }

        return baseValue;
    }

    const handleBarClick = (data: any) => {
        setSelectedMonth(data.month)
        setIsMaximized(true)
        // Reset selected item to first item of the new context or keep null to prompt selection
        if (details?.drill_down?.sections?.[0]?.items?.[0]) {
            setSelectedItem(details.drill_down.sections[0].items[0])
        }
    }

    const ChartContent = (
        <Card className={`col-span-4 shadow-sm flex flex-col h-full border-zinc-200 dark:border-zinc-800 group relative transition-all duration-300 ${details ? 'cursor-pointer hover:shadow-md hover:border-primary/50' : ''}`}>
            <CardHeader>
                <CardTitle>Revenue Trends</CardTitle>
                <CardDescription>Monthly revenue performance (ZMW)</CardDescription>
            </CardHeader>
            <CardContent className="pl-2 flex-1 relative">
                {loading ? (
                    <div className="h-[240px] flex items-center justify-center bg-zinc-50 dark:bg-zinc-900 rounded-md animate-pulse"></div>
                ) : (
                    <ResponsiveContainer width="100%" height={240}>
                        <BarChart data={data} onClick={(data: any) => data && data.activePayload && handleBarClick(data.activePayload[0].payload)}>
                            <XAxis
                                dataKey="month"
                                stroke="#888888"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                stroke="#888888"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(value) => {
                                    if (value >= 1000000000) return `K${(value / 1000000000).toFixed(1)}B`
                                    if (value >= 1000000) return `K${(value / 1000000).toFixed(0)}M`
                                    return `K${(value / 1000)}k`
                                }}
                            />
                            <Tooltip
                                cursor={{ fill: 'transparent' }}
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                formatter={(value: any) => [`ZMW ${value.toLocaleString()}`, 'Revenue']}
                            />
                            <Bar
                                dataKey="revenue"
                                fill="currentColor"
                                radius={[4, 4, 0, 0]}
                                className="fill-primary transition-all duration-300 hover:fill-primary/80 cursor-pointer"
                            />
                        </BarChart>
                    </ResponsiveContainer>
                )}
            </CardContent>
            {filterContext && (
                <CardFooter className="py-3 bg-zinc-50/50 dark:bg-zinc-900/50 border-t flex items-center justify-between mt-auto">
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

    if (!details) {
        return ChartContent
    }

    return (
        <Sheet open={isMaximized} onOpenChange={setIsMaximized}>
            {/* Removed SheetTrigger as we control open state manually via Bar Click or SheetTrigger wrapping the Card handled above? 
                Actually, keeping SheetTrigger as wrapper is good for "General Click", but Bar Click is specific.
                To allow both, we can keep SheetTrigger but control Open state. 
            */}
            <SheetTrigger asChild>
                <div className="col-span-4 h-full" onClick={() => { setSelectedMonth(null); setIsMaximized(true); }}>
                    {ChartContent}
                </div>
            </SheetTrigger>
            <SheetContent className={cn(
                "w-full overflow-hidden flex flex-col transition-all duration-300 ease-in-out p-0 gap-0",
                isMaximized ? "max-w-[100vw] sm:max-w-[100vw] h-screen" : "sm:max-w-md"
            )}>
                <div className="p-6 pb-2 border-b">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                <TrendingUp className="h-5 w-5" />
                            </div>
                            <div>
                                <SheetTitle className="text-xl">Revenue Analysis {selectedMonth ? `- ${selectedMonth}` : ''}</SheetTitle>
                                {selectedMonth && <p className="text-xs text-muted-foreground">Monthly Deep Dive</p>}
                            </div>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => { e.stopPropagation(); setIsMaximized(!isMaximized); }}
                            className="h-8 w-8 text-muted-foreground hover:text-foreground mr-8"
                        >
                            {isMaximized ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                        </Button>
                    </div>
                    <SheetDescription className="text-left mb-4">
                        Detailed breakdown of revenue sources and geographic performance.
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
                        <div className="p-6 bg-primary/[0.03] dark:bg-primary/[0.02] rounded-2xl border border-primary/10">
                            <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-1">Total Revenue</p>
                            <div className="flex items-baseline gap-2">
                                <span className="text-4xl font-bold text-foreground tracking-tight">{getVariedValue(details.value, selectedMonth)}</span>
                                <span className="text-sm font-semibold flex items-center text-emerald-600">
                                    <ArrowUpRight className="h-4 w-4" />
                                    {details.change}
                                </span>
                            </div>
                        </div>

                        {/* Granular Sections (Level 2) */}
                        {details.drill_down.sections.map((section, sIdx) => (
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
                                                    ? "bg-primary text-primary-foreground border-primary ring-2 ring-primary/20"
                                                    : "bg-card/50 hover:bg-zinc-50 dark:hover:bg-zinc-900 text-zinc-600 dark:text-zinc-400"
                                            )}
                                        >
                                            <span className={cn("text-sm font-medium", isMaximized && selectedItem === item ? "text-primary-foreground" : "")}>{item.label}</span>
                                            <span className={cn("font-bold", isMaximized && selectedItem === item ? "text-primary-foreground" : "text-zinc-900 dark:text-zinc-100")}>{getVariedValue(item.value, selectedMonth)}</span>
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
                                        <div className="text-3xl font-bold text-primary">{getVariedValue(selectedItem.value, selectedMonth)}</div>
                                    </div>

                                    {selectedItem.sub_items && selectedItem.sub_items.length > 0 ? (
                                        <div className="grid grid-cols-2 gap-4">
                                            {selectedItem.sub_items.map((subItem, idx) => (
                                                <div key={idx} className="p-5 rounded-xl border bg-card hover:shadow-md transition-shadow">
                                                    <p className="text-sm font-medium text-muted-foreground mb-2">{subItem.label}</p>
                                                    <p className="text-xl font-bold text-foreground">{getVariedValue(subItem.value, selectedMonth)}</p>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="flex items-center justify-center h-64 text-muted-foreground border-2 border-dashed rounded-xl">
                                            No detailed breakdown available for this segment
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                                    <div className="p-4 bg-zinc-100 dark:bg-zinc-800 rounded-full mb-4">
                                        <ArrowUpRight className="h-8 w-8 opacity-50" />
                                    </div>
                                    <p className="text-lg font-medium">Select a segment from the left to view details</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </SheetContent>
        </Sheet>
    )
}
