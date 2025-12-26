import { useEffect, useState } from "react"
import { ROAWidget } from "@/components/kpis/ROAWidget"
import { MetricWidget } from "@/components/kpis/MetricWidget"
import { RevenueChart } from "@/components/kpis/RevenueChart"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, Users, ShieldCheck, Zap, FileInput } from "lucide-react"

interface DashboardData {
    nim: { value: number; change: number; trend: 'up' | 'down' | 'neutral'; details?: any[] }
    active_customers: { value: number; change: number; trend: 'up' | 'down' | 'neutral'; details?: any[] }
    compliance_score: { value: number; change: number; trend: 'up' | 'down' | 'neutral'; details?: any[] }
    revenue_trend: { month: string; revenue: number }[]
}

export function Dashboard() {
    const [data, setData] = useState<DashboardData | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchData() {
            try {
                const response = await fetch('/data/dashboard_metrics.json')
                const jsonData = await response.json()
                setData(jsonData)
            } catch (error) {
                console.error("Failed to load dashboard metrics", error)
            } finally {
                setLoading(false)
            }
        }
        fetchData()
    }, [])

    return (
        <div className="space-y-8">
            <div className="flex flex-col gap-1">
                <h2 className="text-3xl font-bold tracking-tight text-foreground">Executive Overview</h2>
                <p className="text-muted-foreground">Real-time insights for Zambia Operations.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <ROAWidget />

                <MetricWidget
                    title="Net Interest Margin"
                    value={`${data?.nim.value}%`}
                    change={`${(data?.nim.change ?? 0) > 0 ? '+' : ''}${data?.nim.change}%`}
                    trend={data?.nim.trend}
                    icon={BarChart3}
                    description="vs last month"
                    loading={loading}
                    details={data?.nim.details}
                />

                <MetricWidget
                    title="Active Customers"
                    value={data?.active_customers.value.toLocaleString() ?? '--'}
                    change={`${(data?.active_customers.change ?? 0) > 0 ? '+' : ''}${data?.active_customers.change}`}
                    trend={data?.active_customers.trend}
                    icon={Users}
                    description="new this month"
                    loading={loading}
                    details={data?.active_customers.details}
                />

                <MetricWidget
                    title="Compliance Score"
                    value={`${data?.compliance_score.value}/100`}
                    change={`${(data?.compliance_score.change ?? 0) > 0 ? '+' : ''}${data?.compliance_score.change}`}
                    trend={data?.compliance_score.trend}
                    icon={ShieldCheck}
                    description="BoZ regulations"
                    loading={loading}
                    details={data?.compliance_score.details}
                />
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                <RevenueChart data={data?.revenue_trend || []} loading={loading} />

                <Card className="col-span-3 shadow-sm">
                    <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex items-center p-3 border rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors cursor-pointer gap-3">
                                <div className="p-2 bg-primary/10 rounded-full text-primary">
                                    <Zap className="h-4 w-4" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium">Generate Daily Report</p>
                                    <p className="text-xs text-muted-foreground">Export PDF for management</p>
                                </div>
                            </div>
                            <div className="flex items-center p-3 border rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors cursor-pointer gap-3">
                                <div className="p-2 bg-primary/10 rounded-full text-primary">
                                    <FileInput className="h-4 w-4" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium">Capture KPI Data</p>
                                    <p className="text-xs text-muted-foreground">Manual entry form</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
