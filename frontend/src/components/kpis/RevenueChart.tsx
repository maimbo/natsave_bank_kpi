import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

interface RevenueData {
    month: string
    revenue: number
}

interface RevenueChartProps {
    data: RevenueData[]
    loading?: boolean
}

export function RevenueChart({ data, loading }: RevenueChartProps) {
    if (loading) {
        return (
            <Card className="col-span-4 shadow-sm">
                <CardHeader>
                    <CardTitle>Revenue Trends</CardTitle>
                    <CardDescription>Monthly revenue performance (ZMW)</CardDescription>
                </CardHeader>
                <CardContent className="pl-2">
                    <div className="h-[240px] flex items-center justify-center bg-zinc-50 dark:bg-zinc-900 rounded-md animate-pulse">
                    </div>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card className="col-span-4 shadow-sm">
            <CardHeader>
                <CardTitle>Revenue Trends</CardTitle>
                <CardDescription>Monthly revenue performance (ZMW)</CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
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
                            formatter={(value: number) => [`ZMW ${value.toLocaleString()}`, 'Revenue']}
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
        </Card>
    )
}
