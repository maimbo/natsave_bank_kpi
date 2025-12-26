import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUpRight, ArrowDownRight } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"

interface WidgetDetail {
    label: string
    value: string
    icon?: string
}

interface MetricWidgetProps {
    title: string
    value: string | number
    change?: string
    trend?: 'up' | 'down' | 'neutral'
    icon: LucideIcon
    description?: string
    loading?: boolean
    details?: WidgetDetail[]
}

export function MetricWidget({ title, value, change, trend, icon: Icon, description, loading, details }: MetricWidgetProps) {
    return (
        <Card className="shadow-sm hover:shadow-md transition-shadow duration-300 border-zinc-200 dark:border-zinc-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
                <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-full">
                    <Icon className="h-4 w-4 text-muted-foreground" />
                </div>
            </CardHeader>
            <CardContent>
                {loading ? (
                    <div className="space-y-2">
                        <Skeleton className="h-8 w-24" />
                        <Skeleton className="h-4 w-16" />
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div className="space-y-1">
                            <div className="text-2xl font-bold">{value}</div>
                            {(change || description) && (
                                <p className="text-xs text-muted-foreground flex items-center">
                                    {trend === 'up' && <ArrowUpRight className="h-3 w-3 mr-1 text-green-500" />}
                                    {trend === 'down' && <ArrowDownRight className="h-3 w-3 mr-1 text-red-500" />}
                                    <span className={trend === 'up' ? 'text-green-500' : trend === 'down' ? 'text-red-500' : ''}>
                                        {change}
                                    </span>
                                    {description && <span className="ml-1">{description}</span>}
                                </p>
                            )}
                        </div>

                        {details && details.length > 0 && (
                            <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                                {details.map((detail, index) => (
                                    <div key={index} className="space-y-1">
                                        <p className="text-xs text-muted-foreground">{detail.label}</p>
                                        <p className="text-sm font-semibold flex items-center">
                                            {detail.value}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
