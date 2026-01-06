import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "lucide-react"

interface RevenueData {
    month: string
    revenue: number
}

interface RevenueChartProps {
    data: RevenueData[]
    loading?: boolean
    filterContext?: {
        year: string
        period?: string
    }
}

export function RevenueChart({ data, loading, filterContext }: RevenueChartProps) {
    if (loading) {
        return (
            <Card className="col-span-4 shadow-sm flex flex-col h-full border-zinc-200 dark:border-zinc-800">
                <CardHeader>
                    <CardTitle>Revenue Trends</CardTitle>
                    <CardDescription>Monthly revenue performance (ZMW)</CardDescription>
                </CardHeader>
                <CardContent className="pl-2 flex-1">
                    <div className="h-[240px] flex items-center justify-center bg-zinc-50 dark:bg-zinc-900 rounded-md animate-pulse">
                    </div>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card className="col-span-4 shadow-sm flex flex-col h-full border-zinc-200 dark:border-zinc-800">
            <CardHeader>
                <CardTitle>Revenue Trends</CardTitle>
                <CardDescription>Monthly revenue performance (ZMW)</CardDescription>
            </CardHeader>
            <CardContent className="pl-2 flex-1">
                <ResponsiveContainer width="100%" height={240}>
                    <BarChart data={data}>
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
                            tickFormatter={(value) => `K${(value / 1000)}k`}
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
                            className="fill-primary"
                        />
                    </BarChart>
                </ResponsiveContainer>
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
}
