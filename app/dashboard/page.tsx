"use client"

import { TopBar } from "@/components/dashboard/top-bar"
import { KPICard } from "@/components/dashboard/kpi-card"
import { StatusBadge } from "@/components/dashboard/status-badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Activity,
  CheckCircle,
  Clock,
  Layers,
  DollarSign,
  Package,
  ShoppingCart,
  Building2,
} from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  ComposedChart,
  Area,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter,
  Legend,
} from "recharts"

// Revenue & Units data matching the screenshot
const revenueData = [
  { month: "Jan", revenue: 4200, quantity: 2800 },
  { month: "Feb", revenue: 3800, quantity: 3200 },
  { month: "Mar", revenue: 5100, quantity: 3500 },
  { month: "Apr", revenue: 5800, quantity: 4200 },
  { month: "May", revenue: 6200, quantity: 4800 },
  { month: "Jun", revenue: 6800, quantity: 5200 },
  { month: "Jul", revenue: 7200, quantity: 5800 },
  { month: "Aug", revenue: 7800, quantity: 6200 },
  { month: "Sep", revenue: 8200, quantity: 6500 },
  { month: "Oct", revenue: 9500, quantity: 7200 },
  { month: "Nov", revenue: 10800, quantity: 4200 },
  { month: "Dec", revenue: 9200, quantity: 4800 },
]

// Quarterly analysis data
const quarterlyData = [
  { quarter: "Q1", value1: 2800, value2: 1200, value3: 800 },
  { quarter: "Q2", value1: 3500, value2: 1800, value3: 1200 },
  { quarter: "Q3", value1: 4200, value2: 2200, value3: 1500 },
  { quarter: "Q4", value1: 4800, value2: 2500, value3: 1800 },
]

// Gender breakdown
const genderData = [
  { name: "Male", value: 86, fill: "#2563eb" },
  { name: "Female", value: 14, fill: "#14b8a6" },
]

// Age range data
const ageRangeData = [
  { range: "0-18", value: 320 },
  { range: "19-24", value: 520 },
  { range: "25-34", value: 780 },
  { range: "35-44", value: 620 },
  { range: "45-54", value: 480 },
  { range: "55-64", value: 380 },
]

// Categories by Age data
const categoryAgeData = [
  { range: "0-18", electronics: 450, clothing: 380, furniture: 320 },
  { range: "19-24", electronics: 680, clothing: 520, furniture: 420 },
  { range: "25-34", electronics: 920, clothing: 780, furniture: 580 },
  { range: "35-44", electronics: 780, clothing: 620, furniture: 520 },
  { range: "45-54", electronics: 580, clothing: 480, furniture: 420 },
  { range: "55-64", electronics: 420, clothing: 380, furniture: 280 },
]

// Scatter plot data
const scatterData = [
  { x: 12000, y: 120, gender: "male" },
  { x: 28000, y: 180, gender: "female" },
  { x: 35000, y: 220, gender: "male" },
  { x: 42000, y: 280, gender: "female" },
  { x: 55000, y: 320, gender: "male" },
  { x: 62000, y: 340, gender: "male" },
  { x: 75000, y: 380, gender: "female" },
  { x: 85000, y: 420, gender: "male" },
  { x: 95000, y: 480, gender: "male" },
  { x: 105000, y: 520, gender: "male" },
  { x: 115000, y: 540, gender: "female" },
]

// DAG runs data
const dagRuns = [
  { name: "data_pipeline_v2", status: "success" as const, duration: "2m 34s", timestamp: "2 min ago" },
  { name: "ml_training_job", status: "running" as const, duration: "5m 12s", timestamp: "5 min ago" },
  { name: "etl_daily_batch", status: "success" as const, duration: "12m 45s", timestamp: "15 min ago" },
  { name: "report_generator", status: "failed" as const, duration: "1m 23s", timestamp: "32 min ago" },
  { name: "sync_external_api", status: "success" as const, duration: "45s", timestamp: "1 hr ago" },
]

// Worker nodes data
const workers = [
  { name: "worker-01", cpu: 45, memory: 62, tasks: 12, status: "healthy" },
  { name: "worker-02", cpu: 78, memory: 84, tasks: 18, status: "healthy" },
  { name: "worker-03", cpu: 92, memory: 88, tasks: 24, status: "warning" },
  { name: "scheduler", cpu: 23, memory: 41, tasks: 3, status: "healthy" },
]

const COLORS = ["#2563eb", "#14b8a6", "#22c55e", "#06b6d4"]

export default function DashboardPage() {
  return (
    <div className="flex flex-col h-full">
      <TopBar
        title="Analytics Dashboard"
        subtitle="Real-time insights and performance metrics"
      />

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            title="Total Revenue"
            value="$14.48M"
            change={12.5}
            icon={DollarSign}
            iconColor="text-[#22c55e]"
            iconBgColor="bg-[#22c55e]/20"
          />
          <KPICard
            title="Total Units"
            value="32,386"
            change={8.2}
            icon={Package}
            iconColor="text-[#14b8a6]"
            iconBgColor="bg-[#14b8a6]/20"
          />
          <KPICard
            title="Total Sales"
            value="28,774"
            change={-2.4}
            icon={ShoppingCart}
            iconColor="text-[#2563eb]"
            iconBgColor="bg-[#2563eb]/20"
          />
          <KPICard
            title="Total Brands"
            value="156"
            change={5.1}
            icon={Building2}
            iconColor="text-[#06b6d4]"
            iconBgColor="bg-[#06b6d4]/20"
          />
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue vs Units Chart */}
          <Card className="lg:col-span-2 bg-card border-border">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-foreground">
                  Revenue vs Units Sold
                </CardTitle>
                <div className="flex items-center gap-4 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#2563eb]" />
                    <span className="text-muted-foreground">Total Revenue</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#14b8a6]" />
                    <span className="text-muted-foreground">Total Quantity</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <ComposedChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 12 }}
                  />
                  <YAxis
                    yAxisId="left"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 12 }}
                    tickFormatter={(v) => `${v / 1000}K`}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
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
                    labelStyle={{ color: "#f8fafc" }}
                  />
                  <Bar
                    yAxisId="left"
                    dataKey="revenue"
                    fill="#2563eb"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={40}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="quantity"
                    stroke="#14b8a6"
                    strokeWidth={2}
                    dot={{ fill: "#14b8a6", strokeWidth: 2, r: 4 }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Quarterly Analysis */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-foreground">
                Analysis Report
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={quarterlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis
                    dataKey="quarter"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 12 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 12 }}
                    tickFormatter={(v) => `${v / 1000}K`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "1px solid #334155",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="value1" stackId="a" fill="#2563eb" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="value2" stackId="a" fill="#14b8a6" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="value3" stackId="a" fill="#22c55e" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Scatter Chart - Categories by Revenue */}
          <Card className="lg:col-span-2 bg-card border-border">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-foreground">
                  Top Categories by Revenue, Units Sold and Gender
                </CardTitle>
                <div className="flex items-center gap-4 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#14b8a6]" />
                    <span className="text-muted-foreground">Female</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#2563eb]" />
                    <span className="text-muted-foreground">Male</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis
                    type="number"
                    dataKey="x"
                    name="Revenue"
                    tick={{ fill: "#64748b", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `${v / 1000}K`}
                  />
                  <YAxis
                    type="number"
                    dataKey="y"
                    name="Units"
                    tick={{ fill: "#64748b", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ strokeDasharray: "3 3" }}
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "1px solid #334155",
                      borderRadius: "8px",
                    }}
                  />
                  <Scatter
                    data={scatterData.filter((d) => d.gender === "male")}
                    fill="#2563eb"
                  />
                  <Scatter
                    data={scatterData.filter((d) => d.gender === "female")}
                    fill="#14b8a6"
                  />
                </ScatterChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Gender Breakdown Pie Chart */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-foreground">
                Gender Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={genderData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {genderData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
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
              <div className="text-center -mt-8">
                <p className="text-2xl font-bold text-[#14b8a6]">14%</p>
                <p className="text-sm text-muted-foreground">Female</p>
              </div>
              <div className="flex items-center gap-6 mt-4 text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#14b8a6]" />
                  <span className="text-muted-foreground">Female (14%)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#2563eb]" />
                  <span className="text-muted-foreground">Male (86%)</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 3 - Age Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Age Range Breakdown */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-foreground">
                Age Range Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={ageRangeData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                  <XAxis
                    type="number"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 12 }}
                  />
                  <YAxis
                    type="category"
                    dataKey="range"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 12 }}
                    width={50}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "1px solid #334155",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar
                    dataKey="value"
                    fill="url(#ageGradient)"
                    radius={[0, 4, 4, 0]}
                  />
                  <defs>
                    <linearGradient id="ageGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#2563eb" />
                      <stop offset="100%" stopColor="#14b8a6" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Top 3 Categories by Revenue and Age */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-foreground">
                  Top 3 Categories by Revenue and Age
                </CardTitle>
                <div className="flex items-center gap-4 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#2563eb]" />
                    <span className="text-muted-foreground">Electronics</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#14b8a6]" />
                    <span className="text-muted-foreground">Clothing</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
                    <span className="text-muted-foreground">Furniture</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={categoryAgeData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                  <XAxis
                    type="number"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 12 }}
                  />
                  <YAxis
                    type="category"
                    dataKey="range"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 12 }}
                    width={50}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "1px solid #334155",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="electronics" stackId="a" fill="#2563eb" />
                  <Bar dataKey="clothing" stackId="a" fill="#14b8a6" />
                  <Bar dataKey="furniture" stackId="a" fill="#22c55e" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* DAG Runs & Cluster Health Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent DAG Runs */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-foreground">
                Recent DAG Runs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="text-muted-foreground text-xs">DAG NAME</TableHead>
                    <TableHead className="text-muted-foreground text-xs">STATUS</TableHead>
                    <TableHead className="text-muted-foreground text-xs">DURATION</TableHead>
                    <TableHead className="text-muted-foreground text-xs text-right">TIMESTAMP</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {dagRuns.map((run, i) => (
                    <TableRow key={i} className="border-border">
                      <TableCell className="font-mono text-sm text-foreground">
                        {run.name}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={run.status} />
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        {run.duration}
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm text-right">
                        {run.timestamp}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Cluster Health */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-foreground">
                Cluster Health
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {workers.map((worker) => (
                  <div
                    key={worker.name}
                    className="bg-secondary/50 rounded-lg p-4 border border-border"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-[#2563eb]/20 rounded">
                          <Layers className="h-4 w-4 text-[#2563eb]" />
                        </div>
                        <span className="text-sm font-medium text-foreground">
                          {worker.name}
                        </span>
                      </div>
                      <span
                        className={`h-2 w-2 rounded-full ${
                          worker.status === "healthy" ? "bg-[#22c55e]" : "bg-[#eab308]"
                        }`}
                      />
                    </div>

                    {/* CPU */}
                    <div className="space-y-1 mb-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground flex items-center gap-1">
                          <Activity className="h-3 w-3" />
                          CPU
                        </span>
                        <span
                          className={
                            worker.cpu > 80
                              ? "text-[#ef4444]"
                              : worker.cpu > 60
                              ? "text-[#eab308]"
                              : "text-[#22c55e]"
                          }
                        >
                          {worker.cpu}%
                        </span>
                      </div>
                      <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            worker.cpu > 80
                              ? "bg-[#ef4444]"
                              : worker.cpu > 60
                              ? "bg-[#eab308]"
                              : "bg-[#22c55e]"
                          }`}
                          style={{ width: `${worker.cpu}%` }}
                        />
                      </div>
                    </div>

                    {/* Memory */}
                    <div className="space-y-1 mb-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground flex items-center gap-1">
                          <Package className="h-3 w-3" />
                          Memory
                        </span>
                        <span
                          className={
                            worker.memory > 80
                              ? "text-[#ef4444]"
                              : worker.memory > 60
                              ? "text-[#eab308]"
                              : "text-[#22c55e]"
                          }
                        >
                          {worker.memory}%
                        </span>
                      </div>
                      <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            worker.memory > 80
                              ? "bg-[#ef4444]"
                              : worker.memory > 60
                              ? "bg-[#eab308]"
                              : "bg-[#22c55e]"
                          }`}
                          style={{ width: `${worker.memory}%` }}
                        />
                      </div>
                    </div>

                    {/* Active Tasks */}
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        Active Tasks
                      </span>
                      <span className="text-foreground">{worker.tasks}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
