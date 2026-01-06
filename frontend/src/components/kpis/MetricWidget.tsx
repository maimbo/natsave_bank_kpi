import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, ArrowDownRight, ChevronRight, Calendar } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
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
        <Sheet>
            <SheetTrigger asChild>
                <div className="h-full">
                    {CardContentRender}
                </div>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-md overflow-y-auto">
                <SheetHeader className="pb-6">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="p-2 bg-primary/10 rounded-lg text-primary">
                            <Icon className="h-5 w-5" />
                        </div>
                        <SheetTitle className="text-xl">{title}</SheetTitle>
                    </div>
                    <SheetDescription className="text-left mb-4">
                        Deep dive analysis of {title} and contributing sub-metrics.
                    </SheetDescription>

                    {filterContext && (
                        <div className="flex items-center justify-between py-2 border-t border-b border-zinc-100 dark:border-zinc-800">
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
                </SheetHeader>

                <div className="mt-8 space-y-8 pb-8">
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

                    {/* Granular Sections */}
                    {drill_down.sections.map((section, sIdx) => (
                        <div key={sIdx} className="space-y-4">
                            <h4 className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.2em] px-1">
                                {section.title}
                            </h4>
                            <div className="grid gap-3">
                                {section.items.map((item, iIdx) => (
                                    <div key={iIdx} className="flex items-center justify-between p-4 rounded-xl border bg-card/50 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors shadow-sm">
                                        <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">{item.label}</span>
                                        <span className="font-bold text-zinc-900 dark:text-zinc-100">{item.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </SheetContent>
        </Sheet>
    )
}
