import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { TrendingUp, ArrowUpRight, Activity } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"

interface ROAData {
    report_date: string
    net_income: number
    total_assets: number
    roa_percentage: number
}

export function ROAWidget() {
    const [data, setData] = useState<ROAData | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        async function fetchData() {
            try {
                const response = await fetch('/data/roa_summary.json')
                if (!response.ok) throw new Error('Failed to fetch data')
                const jsonData = await response.json()

                if (Array.isArray(jsonData) && jsonData.length > 0) {
                    setData(jsonData[0])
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

    if (error) {
        return (
            <Card className="border-destructive/50 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Return on Assets</CardTitle>
                    <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-sm text-destructive font-medium">{error}</div>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card className="shadow-sm hover:shadow-md transition-shadow duration-300 border-zinc-200 dark:border-zinc-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="space-y-1">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Return on Assets (ROA)</CardTitle>
                    <CardDescription className="text-xs">Profitability relative to total assets</CardDescription>
                </div>
                <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-full">
                    <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400" />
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
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-bold tracking-tight text-foreground">
                                {data?.roa_percentage}%
                            </span>
                            <span className="text-sm font-medium text-green-600 dark:text-green-500 flex items-center">
                                <ArrowUpRight className="h-3 w-3 mr-0.5" />
                                4.5%
                            </span>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                            <div className="space-y-1">
                                <p className="text-xs text-muted-foreground">Net Income</p>
                                <p className="text-sm font-semibold flex items-center">
                                    <span className="text-xs text-muted-foreground mr-1">ZMW</span>
                                    {data?.net_income.toLocaleString()}
                                </p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-xs text-muted-foreground">Total Assets</p>
                                <p className="text-sm font-semibold flex items-center">
                                    <span className="text-xs text-muted-foreground mr-1">ZMW</span>
                                    {(data?.total_assets! / 1000000).toFixed(1)}M
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
