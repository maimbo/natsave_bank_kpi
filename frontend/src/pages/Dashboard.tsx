import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { ROAWidget } from "@/components/kpis/ROAWidget"
import { MetricWidget } from "@/components/kpis/MetricWidget"
import { RevenueChart } from "@/components/kpis/RevenueChart"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { BarChart3, Users, ShieldCheck, Zap, FileInput, ChevronRight, ListFilter } from "lucide-react"

// ... (Existing interfaces MetricItem, MetricDrillDown, MetricData, DashboardData)

interface MetricItem {
    label: string
    value: string
}

interface MetricDrillDown {
    sections: {
        title: string
        items: MetricItem[]
    }[]
}

interface MetricData {
    value: number
    change: number
    trend: 'up' | 'down' | 'neutral'
    summary_details: MetricItem[]
    drill_down: MetricDrillDown
}

interface DashboardData {
    nim: MetricData
    active_customers: MetricData
    compliance_score: MetricData
    revenue_trend: { month: string; revenue: number }[]
}

export function Dashboard() {
    const [data, setData] = useState<DashboardData | null>(null)
    const [loading, setLoading] = useState(true)
    const [financialYear, setFinancialYear] = useState("2024")
    const [period, setPeriod] = useState("Q1")

    useEffect(() => {
        async function fetchData() {
            setLoading(true)
            try {
                const response = await fetch('/data/dashboard_metrics.json')
                if (!response.ok) throw new Error('Failed to fetch metrics')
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

    const filterContext = {
        year: financialYear,
        period: period
    }

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div className="flex flex-col gap-1">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground">Executive Overview</h2>
                    <p className="text-muted-foreground text-sm">Real-time Zambia operations intelligence and performance metrics.</p>
                </div>
                <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="outline" className="gap-2">
                            <ListFilter className="h-4 w-4" />
                            Filters
                        </Button>
                    </SheetTrigger>
                    <SheetContent>
                        <SheetHeader>
                            <SheetTitle>Dashboard Filters</SheetTitle>
                            <SheetDescription>
                                Refine the dashboard data by selecting a financial year and reporting period.
                            </SheetDescription>
                        </SheetHeader>
                        <div className="grid gap-4 py-8">
                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                    Financial Year
                                </label>
                                <Select value={financialYear} onValueChange={setFinancialYear}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Year" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="2024">2024</SelectItem>
                                        <SelectItem value="2023">2023</SelectItem>
                                        <SelectItem value="2022">2022</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                    Period
                                </label>
                                <Select value={period} onValueChange={setPeriod}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Period" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="All">Full Year</SelectItem>
                                        <SelectItem value="Q1">Q1 (Jan-Mar)</SelectItem>
                                        <SelectItem value="Q2">Q2 (Apr-Jun)</SelectItem>
                                        <SelectItem value="Q3">Q3 (Jul-Sep)</SelectItem>
                                        <SelectItem value="Q4">Q4 (Oct-Dec)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </SheetContent>
                </Sheet>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <ROAWidget filterContext={filterContext} />

                <MetricWidget
                    title="Net Interest Margin"
                    value={`${data?.nim.value}%`}
                    change={`${(data?.nim.change ?? 0) > 0 ? '+' : ''}${data?.nim.change}%`}
                    trend={data?.nim.trend}
                    icon={BarChart3}
                    description="vs last month"
                    loading={loading}
                    summary_details={data?.nim.summary_details}
                    drill_down={data?.nim.drill_down}
                    filterContext={filterContext}
                />

                <MetricWidget
                    title="Active Customers"
                    value={data?.active_customers.value.toLocaleString() ?? '--'}
                    change={`${(data?.active_customers.change ?? 0) > 0 ? '+' : ''}${data?.active_customers.change}`}
                    trend={data?.active_customers.trend}
                    icon={Users}
                    description="new this month"
                    loading={loading}
                    summary_details={data?.active_customers.summary_details}
                    drill_down={data?.active_customers.drill_down}
                    filterContext={filterContext}
                />

                <MetricWidget
                    title="Compliance Score"
                    value={`${data?.compliance_score.value}/100`}
                    change={`${(data?.compliance_score.change ?? 0) > 0 ? '+' : ''}${data?.compliance_score.change}`}
                    trend={data?.compliance_score.trend}
                    icon={ShieldCheck}
                    description="BoZ regulations"
                    loading={loading}
                    summary_details={data?.compliance_score.summary_details}
                    drill_down={data?.compliance_score.drill_down}
                    filterContext={filterContext}
                />
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                <RevenueChart data={data?.revenue_trend || []} loading={loading} filterContext={filterContext} />

                <Card className="col-span-3 shadow-sm border-zinc-200 dark:border-zinc-800">
                    <CardHeader>
                        <CardTitle className="text-lg">Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <Link to="/reports" className="flex items-center p-4 border rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all duration-200 cursor-pointer gap-4 group">
                                <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                    <Zap className="h-5 w-5" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-bold">Generate Daily Report</p>
                                    <p className="text-xs text-muted-foreground">Export performance PDF for management</p>
                                </div>
                                <ChevronRight className="h-4 w-4 text-zinc-300 group-hover:text-primary transition-colors" />
                            </Link>
                            <Link to="/data-capture" className="flex items-center p-4 border rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all duration-200 cursor-pointer gap-4 group">
                                <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                    <FileInput className="h-5 w-5" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-bold">Capture KPI Data</p>
                                    <p className="text-xs text-muted-foreground">Standardized manual entry form</p>
                                </div>
                                <ChevronRight className="h-4 w-4 text-zinc-300 group-hover:text-primary transition-colors" />
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
