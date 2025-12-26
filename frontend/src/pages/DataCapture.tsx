import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "sonner"
import { Save, RefreshCcw, AlertCircle } from "lucide-react"

export function DataCapture() {
    const [isSaving, setIsSaving] = useState(false)

    const handleSave = (section: string) => {
        setIsSaving(true)
        // Simulate API call
        setTimeout(() => {
            setIsSaving(false)
            toast.success(`${section} data saved successfully!`, {
                description: "The metrics have been updated and are now reflecting on the dashboard.",
            })
        }, 1200)
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col gap-1">
                <h2 className="text-3xl font-bold tracking-tight text-foreground">Data Capture</h2>
                <p className="text-muted-foreground">Manual entry for monthly performance indicators across Zambia operations.</p>
            </div>

            <Tabs defaultValue="financials" className="space-y-6">
                <TabsList className="bg-zinc-100 dark:bg-zinc-900 p-1">
                    <TabsTrigger value="financials">Financial Metrics</TabsTrigger>
                    <TabsTrigger value="customers">Customer Metrics</TabsTrigger>
                    <TabsTrigger value="compliance">Compliance & Risk</TabsTrigger>
                </TabsList>

                {/* Financial Metrics Tab */}
                <TabsContent value="financials" className="space-y-6">
                    <Card className="shadow-sm border-zinc-200 dark:border-zinc-800">
                        <CardHeader>
                            <CardTitle>Core Financials</CardTitle>
                            <CardDescription>Enter profit and loss summary for the current reporting month.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="netIncome">Net Income (ZMW)</Label>
                                    <Input id="netIncome" type="number" placeholder="0.00" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="totalAssets">Total Assets (ZMW)</Label>
                                    <Input id="totalAssets" type="number" placeholder="0.00" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="interestIncome">Interest Income (ZMW)</Label>
                                    <Input id="interestIncome" type="number" placeholder="0.00" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="interestExpense">Interest Expense (ZMW)</Label>
                                    <Input id="interestExpense" type="number" placeholder="0.00" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="operatingExpense">Operating Expense (ZMW)</Label>
                                    <Input id="operatingExpense" type="number" placeholder="0.00" />
                                </div>
                            </div>
                            <div className="flex justify-end gap-3 pt-4 border-t">
                                <Button variant="outline" className="gap-2">
                                    <RefreshCcw className="h-4 w-4" /> Reset
                                </Button>
                                <Button className="gap-2" onClick={() => handleSave("Financial")} disabled={isSaving}>
                                    <Save className="h-4 w-4" />
                                    {isSaving ? "Saving..." : "Save Financials"}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Customer Metrics Tab */}
                <TabsContent value="customers" className="space-y-6">
                    <Card className="shadow-sm border-zinc-200 dark:border-zinc-800">
                        <CardHeader>
                            <CardTitle>Customer Segment Performance</CardTitle>
                            <CardDescription>Updates for customer numbers across various banking tiers.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="retail">Retail Customers</Label>
                                    <Input id="retail" type="number" placeholder="Number of accounts" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="corporate">Corporate Customers</Label>
                                    <Input id="corporate" type="number" placeholder="Number of entities" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="sme">SME Customers</Label>
                                    <Input id="sme" type="number" placeholder="Number of businesses" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="churn">Churn (Monthly Account Closures)</Label>
                                    <Input id="churn" type="number" placeholder="0" />
                                </div>
                            </div>
                            <div className="flex justify-end gap-3 pt-4 border-t">
                                <Button variant="outline" className="gap-2">
                                    <RefreshCcw className="h-4 w-4" /> Reset
                                </Button>
                                <Button className="gap-2" onClick={() => handleSave("Customer")} disabled={isSaving}>
                                    <Save className="h-4 w-4" />
                                    {isSaving ? "Saving..." : "Save Customer Metrics"}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Compliance Tab */}
                <TabsContent value="compliance" className="space-y-6">
                    <Card className="shadow-sm border-zinc-200 dark:border-zinc-800">
                        <CardHeader>
                            <CardTitle>Regulatory & Compliance</CardTitle>
                            <CardDescription>Report current ratios and status of outstanding regulatory items.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="lcr">Liquidity Coverage Ratio (%)</Label>
                                    <Input id="lcr" type="number" step="0.1" placeholder="100.0" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="car">Capital Adequacy Ratio (%)</Label>
                                    <Input id="car" type="number" step="0.1" placeholder="10.0" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="pendingAudits">Pending Audit Issues</Label>
                                    <Input id="pendingAudits" type="number" placeholder="0" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="amlAlerts">New AML Alerts (Monthly)</Label>
                                    <Input id="amlAlerts" type="number" placeholder="0" />
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-4 bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-100 dark:border-yellow-900/30 rounded-xl">
                                <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                                <div>
                                    <p className="text-sm font-bold text-yellow-700 dark:text-yellow-500">Notice</p>
                                    <p className="text-xs text-yellow-600 dark:text-yellow-600/80">Regulatory reports must be captured by the 5th of every month as per Bank of Zambia guidelines.</p>
                                </div>
                            </div>
                            <div className="flex justify-end gap-3 pt-4 border-t">
                                <Button variant="outline" className="gap-2">
                                    <RefreshCcw className="h-4 w-4" /> Reset
                                </Button>
                                <Button className="gap-2" onClick={() => handleSave("Compliance")} disabled={isSaving}>
                                    <Save className="h-4 w-4" />
                                    {isSaving ? "Saving..." : "Save Compliance Data"}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}
