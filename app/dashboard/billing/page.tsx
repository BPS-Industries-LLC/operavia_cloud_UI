"use client"

import { TopBar } from "@/components/dashboard/top-bar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { CreditCard, Download, Zap, Clock, HardDrive, ArrowUpRight } from "lucide-react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const usageData = [
  { day: "Mar 1", tasks: 1200 },
  { day: "Mar 5", tasks: 1800 },
  { day: "Mar 10", tasks: 2200 },
  { day: "Mar 15", tasks: 2800 },
  { day: "Mar 20", tasks: 3200 },
]

const computeData = [
  { day: "Mar 1", hours: 45 },
  { day: "Mar 5", hours: 62 },
  { day: "Mar 10", hours: 78 },
  { day: "Mar 15", hours: 95 },
  { day: "Mar 20", hours: 112 },
]

const usageBreakdown = [
  { name: "Data Pipelines", value: 45, color: "#2563eb" },
  { name: "ML Training", value: 30, color: "#14b8a6" },
  { name: "ETL Jobs", value: 15, color: "#22c55e" },
  { name: "Other", value: 10, color: "#64748b" },
]

const invoices = [
  { id: "INV-2026-003", date: "Mar 1, 2026", amount: "$2,450.00", status: "paid" },
  { id: "INV-2026-002", date: "Feb 1, 2026", amount: "$2,180.00", status: "paid" },
  { id: "INV-2026-001", date: "Jan 1, 2026", amount: "$1,950.00", status: "paid" },
  { id: "INV-2025-012", date: "Dec 1, 2025", amount: "$1,820.00", status: "paid" },
]

export default function BillingPage() {
  return (
    <div className="flex flex-col h-full">
      <TopBar
        title="Usage & Billing"
        subtitle="Monitor resource consumption and billing"
        showExport={false}
      />

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Current Plan */}
        <Card className="bg-card border-border overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#2563eb]/10 to-[#14b8a6]/10" />
          <CardContent className="pt-6 relative">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge className="bg-[#2563eb] text-white">Pro Plan</Badge>
                  <Badge variant="outline" className="text-muted-foreground">
                    Monthly
                  </Badge>
                </div>
                <h3 className="text-2xl font-bold text-foreground">$299/month</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Billed monthly. Next invoice: Apr 1, 2026
                </p>
              </div>
              <Button className="gap-2 bg-[#2563eb] hover:bg-[#2563eb]/80 text-white">
                <ArrowUpRight className="h-4 w-4" />
                Upgrade Plan
              </Button>
            </div>

            {/* Usage Limits */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground flex items-center gap-1">
                    <Zap className="h-4 w-4" />
                    Tasks Executed
                  </span>
                  <span className="text-foreground">8,234 / 10,000</span>
                </div>
                <Progress value={82.34} className="h-2 bg-secondary">
                  <div
                    className="h-full bg-[#2563eb] rounded-full transition-all"
                    style={{ width: "82.34%" }}
                  />
                </Progress>
                <p className="text-xs text-muted-foreground">82.3% used</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    Compute Hours
                  </span>
                  <span className="text-foreground">112 / 200</span>
                </div>
                <Progress value={56} className="h-2 bg-secondary">
                  <div
                    className="h-full bg-[#14b8a6] rounded-full transition-all"
                    style={{ width: "56%" }}
                  />
                </Progress>
                <p className="text-xs text-muted-foreground">56% used</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground flex items-center gap-1">
                    <HardDrive className="h-4 w-4" />
                    Storage
                  </span>
                  <span className="text-foreground">45 GB / 100 GB</span>
                </div>
                <Progress value={45} className="h-2 bg-secondary">
                  <div
                    className="h-full bg-[#22c55e] rounded-full transition-all"
                    style={{ width: "45%" }}
                  />
                </Progress>
                <p className="text-xs text-muted-foreground">45% used</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Usage Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Tasks Executed */}
          <Card className="lg:col-span-2 bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-foreground">
                Tasks Executed Over Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={usageData}>
                  <defs>
                    <linearGradient id="tasksGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 12 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 12 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "1px solid #334155",
                      borderRadius: "8px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="tasks"
                    stroke="#2563eb"
                    strokeWidth={2}
                    fill="url(#tasksGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Usage Breakdown */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-foreground">
                Usage by Workflow
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie
                    data={usageBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {usageBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "1px solid #334155",
                      borderRadius: "8px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {usageBreakdown.map((item) => (
                  <div key={item.name} className="flex items-center gap-2 text-xs">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-muted-foreground">{item.name}</span>
                    <span className="text-foreground ml-auto">{item.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Compute Hours */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-foreground">
              Compute Hours per Day
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={computeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    border: "1px solid #334155",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="hours" fill="#14b8a6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Invoices */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-sm font-medium text-foreground">
                  Invoice History
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  Download past invoices
                </CardDescription>
              </div>
              <Button variant="outline" size="sm" className="gap-1">
                <CreditCard className="h-4 w-4" />
                Payment Methods
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground text-xs">INVOICE</TableHead>
                  <TableHead className="text-muted-foreground text-xs">DATE</TableHead>
                  <TableHead className="text-muted-foreground text-xs">AMOUNT</TableHead>
                  <TableHead className="text-muted-foreground text-xs">STATUS</TableHead>
                  <TableHead className="text-muted-foreground text-xs text-right">DOWNLOAD</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((invoice) => (
                  <TableRow key={invoice.id} className="border-border hover:bg-secondary/50">
                    <TableCell className="font-mono text-sm text-foreground">
                      {invoice.id}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {invoice.date}
                    </TableCell>
                    <TableCell className="text-sm font-medium text-foreground">
                      {invoice.amount}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className="bg-[#22c55e]/20 text-[#22c55e] border-[#22c55e]/30 capitalize"
                      >
                        {invoice.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Download className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
