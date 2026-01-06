import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, ArrowDownRight, ChevronRight, Calendar, Maximize2, Minimize2 } from "lucide-react"
import type { LucideIcon } from "lucide-react"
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

interface WidgetDetail {
    label: string
    value: string
    sub_items?: WidgetDetail[]
}

interface DrillDownBlock {
    title: string
    items: WidgetDetail[]
}

interface DrillDownData {
    sections: DrillDownBlock[]
}

interface MetricWidgetProps {
    title: string
    value: string | number
    change?: string
    trend?: 'up' | 'down' | 'neutral'
    icon: LucideIcon
    description?: string
    loading?: boolean
    summary_details?: WidgetDetail[]
    drill_down?: DrillDownData
    filterContext?: {
        year: string
        period?: string
    }
}

export function MetricWidget({
    title,
    value,
    change,
    trend,
    icon: Icon,
    description,
    loading,
    summary_details,
    drill_down,
    filterContext
}: MetricWidgetProps) {
    const [isMaximized, setIsMaximized] = useState(false)
    const [selectedItem, setSelectedItem] = useState<WidgetDetail | null>(null)

    // Set initial selected item when drill_down data is available
    if (drill_down && !selectedItem && drill_down.sections.length > 0 && drill_down.sections[0].items.length > 0) {
        setSelectedItem(drill_down.sections[0].items[0])
    }

    const CardContentRender = (
        <Card className={`group relative h-full flex flex-col shadow-sm transition-all duration-300 border-zinc-200 dark:border-zinc-800 ${drill_down ? 'cursor-pointer hover:shadow-md hover:border-primary/50' : ''}`}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
                <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-full group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                    <Icon className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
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
                        <div className="space-y-1">
                            <div className="text-2xl font-bold tracking-tight">{value}</div>
                            {(change || description) && (
                                <p className="text-xs text-muted-foreground flex items-center">
                                    {trend === 'up' && <ArrowUpRight className="h-3 w-3 mr-1 text-emerald-500" />}
                                    {trend === 'down' && <ArrowDownRight className="h-3 w-3 mr-1 text-rose-500" />}
                                    <span className={trend === 'up' ? 'text-emerald-600 font-medium' : trend === 'down' ? 'text-rose-600 font-medium' : ''}>
                                        {change}
                                    </span>
                                    {description && <span className="ml-1 text-zinc-500">{description}</span>}
                                </p>
                            )}
                        </div>

                        {summary_details && summary_details.length > 0 && (
                            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                                {summary_details.map((detail, index) => (
                                    <div key={index} className="space-y-1">
                                        <p className="text-[10px] uppercase font-semibold text-zinc-400 dark:text-zinc-500 tracking-wider">
                                            {detail.label}
                                        </p>
                                        <p className="text-sm font-bold text-zinc-700 dark:text-zinc-300">
                                            {detail.value}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}

                        {drill_down && (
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

    if (!drill_down) {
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
                            <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                <Icon className="h-5 w-5" />
                            </div>
                            <SheetTitle className="text-xl">{title}</SheetTitle>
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
                        Deep dive analysis of {title} and contributing sub-metrics.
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
                            <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-1">Current Aggregate</p>
                            <div className="flex items-baseline gap-2">
                                <span className="text-4xl font-bold text-foreground tracking-tight">{value}</span>
                                {change && (
                                    <span className={`text-sm font-semibold flex items-center ${trend === 'up' ? 'text-emerald-600' : 'text-rose-600'}`}>
                                        {trend === 'up' ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                                        {change}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Granular Sections (Level 2) */}
                        {drill_down.sections.map((section, sIdx) => (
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
                                            <span className={cn("font-bold", isMaximized && selectedItem === item ? "text-primary-foreground" : "text-zinc-900 dark:text-zinc-100")}>{item.value}</span>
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
                                        <div className="text-3xl font-bold text-primary">{selectedItem.value}</div>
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
                                    <div className="p-4 bg-zinc-100 dark:bg-zinc-800 rounded-full mb-4">
                                        <ArrowUpRight className="h-8 w-8 opacity-50" />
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
