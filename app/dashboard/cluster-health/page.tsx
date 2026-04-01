"use client"

import { TopBar } from "@/components/dashboard/top-bar"
import { KPICard } from "@/components/dashboard/kpi-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Server, Cpu, HardDrive, Activity, Layers, Clock, AlertTriangle } from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const cpuData = [
  { time: "00:00", worker1: 35, worker2: 42, worker3: 55, scheduler: 20 },
  { time: "04:00", worker1: 40, worker2: 38, worker3: 60, scheduler: 18 },
  { time: "08:00", worker1: 55, worker2: 62, worker3: 75, scheduler: 25 },
  { time: "12:00", worker1: 68, worker2: 72, worker3: 85, scheduler: 30 },
  { time: "16:00", worker1: 52, worker2: 58, worker3: 72, scheduler: 22 },
  { time: "20:00", worker1: 45, worker2: 48, worker3: 65, scheduler: 20 },
  { time: "Now", worker1: 45, worker2: 78, worker3: 92, scheduler: 23 },
]

const memoryData = [
  { time: "00:00", worker1: 50, worker2: 55, worker3: 60, scheduler: 35 },
  { time: "04:00", worker1: 52, worker2: 58, worker3: 65, scheduler: 38 },
  { time: "08:00", worker1: 60, worker2: 68, worker3: 78, scheduler: 40 },
  { time: "12:00", worker1: 65, worker2: 75, worker3: 85, scheduler: 42 },
  { time: "16:00", worker1: 58, worker2: 70, worker3: 80, scheduler: 40 },
  { time: "20:00", worker1: 55, worker2: 65, worker3: 75, scheduler: 38 },
  { time: "Now", worker1: 62, worker2: 84, worker3: 88, scheduler: 41 },
]

const workers = [
  { name: "worker-01", status: "healthy", cpu: 45, memory: 62, tasks: 12, uptime: "5d 12h", version: "v2.4.1" },
  { name: "worker-02", status: "healthy", cpu: 78, memory: 84, tasks: 18, uptime: "5d 12h", version: "v2.4.1" },
  { name: "worker-03", status: "warning", cpu: 92, memory: 88, tasks: 24, uptime: "2d 8h", version: "v2.4.1" },
  { name: "scheduler", status: "healthy", cpu: 23, memory: 41, tasks: 3, uptime: "5d 12h", version: "v2.4.1" },
]

const queueMetrics = [
  { queue: "high-priority", pending: 5, processing: 12, completed: 1456 },
  { queue: "default", pending: 23, processing: 45, completed: 8923 },
  { queue: "low-priority", pending: 128, processing: 8, completed: 3421 },
]

function getStatusColor(status: string) {
  switch (status) {
    case "healthy":
      return "bg-[#22c55e]"
    case "warning":
      return "bg-[#eab308]"
    case "critical":
      return "bg-[#ef4444]"
    default:
      return "bg-[#64748b]"
  }
}

function getUsageColor(value: number) {
  if (value > 85) return "text-[#ef4444]"
  if (value > 70) return "text-[#eab308]"
  return "text-[#22c55e]"
}

export default function ClusterHealthPage() {
  return (
    <div className="flex flex-col h-full">
      <TopBar
        title="Cluster Health"
        subtitle="Monitor your execution environment"
      />

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* KPI Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            title="Active Workers"
            value="4"
            icon={Server}
            iconColor="text-[#22c55e]"
            iconBgColor="bg-[#22c55e]/20"
          />
          <KPICard
            title="Average CPU"
            value="59.5%"
            change={-5.2}
            changeLabel="vs last hour"
            icon={Cpu}
            iconColor="text-[#2563eb]"
            iconBgColor="bg-[#2563eb]/20"
          />
          <KPICard
            title="Average Memory"
            value="68.8%"
            change={3.1}
            changeLabel="vs last hour"
            icon={HardDrive}
            iconColor="text-[#14b8a6]"
            iconBgColor="bg-[#14b8a6]/20"
          />
          <KPICard
            title="Queue Depth"
            value="156"
            change={12}
            changeLabel="pending tasks"
            icon={Layers}
            iconColor="text-[#eab308]"
            iconBgColor="bg-[#eab308]/20"
          />
        </div>

        {/* Alerts */}
        <Card className="bg-[#eab308]/10 border-[#eab308]/30">
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-5 w-5 text-[#eab308]" />
              <div>
                <p className="text-sm font-medium text-foreground">
                  worker-03 is experiencing high resource utilization
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  CPU at 92%, Memory at 88%. Consider scaling or redistributing workload.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Usage Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* CPU Usage */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-foreground">
                CPU Usage Over Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={cpuData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis
                    dataKey="time"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 12 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 12 }}
                    domain={[0, 100]}
                    tickFormatter={(v) => `${v}%`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "1px solid #334155",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="worker1"
                    stroke="#22c55e"
                    strokeWidth={2}
                    dot={false}
                    name="worker-01"
                  />
                  <Line
                    type="monotone"
                    dataKey="worker2"
                    stroke="#2563eb"
                    strokeWidth={2}
                    dot={false}
                    name="worker-02"
                  />
                  <Line
                    type="monotone"
                    dataKey="worker3"
                    stroke="#ef4444"
                    strokeWidth={2}
                    dot={false}
                    name="worker-03"
                  />
                  <Line
                    type="monotone"
                    dataKey="scheduler"
                    stroke="#14b8a6"
                    strokeWidth={2}
                    dot={false}
                    name="scheduler"
                  />
                </LineChart>
              </ResponsiveContainer>
              <div className="flex items-center justify-center gap-6 mt-4 text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                  <span className="text-muted-foreground">worker-01</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#2563eb]" />
                  <span className="text-muted-foreground">worker-02</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#ef4444]" />
                  <span className="text-muted-foreground">worker-03</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#14b8a6]" />
                  <span className="text-muted-foreground">scheduler</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Memory Usage */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-foreground">
                Memory Usage Over Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={memoryData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis
                    dataKey="time"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 12 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 12 }}
                    domain={[0, 100]}
                    tickFormatter={(v) => `${v}%`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "1px solid #334155",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="worker1"
                    stroke="#22c55e"
                    strokeWidth={2}
                    dot={false}
                    name="worker-01"
                  />
                  <Line
                    type="monotone"
                    dataKey="worker2"
                    stroke="#2563eb"
                    strokeWidth={2}
                    dot={false}
                    name="worker-02"
                  />
                  <Line
                    type="monotone"
                    dataKey="worker3"
                    stroke="#ef4444"
                    strokeWidth={2}
                    dot={false}
                    name="worker-03"
                  />
                  <Line
                    type="monotone"
                    dataKey="scheduler"
                    stroke="#14b8a6"
                    strokeWidth={2}
                    dot={false}
                    name="scheduler"
                  />
                </LineChart>
              </ResponsiveContainer>
              <div className="flex items-center justify-center gap-6 mt-4 text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                  <span className="text-muted-foreground">worker-01</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#2563eb]" />
                  <span className="text-muted-foreground">worker-02</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#ef4444]" />
                  <span className="text-muted-foreground">worker-03</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#14b8a6]" />
                  <span className="text-muted-foreground">scheduler</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Worker Table */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-foreground">
              Worker Nodes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground text-xs">NODE</TableHead>
                  <TableHead className="text-muted-foreground text-xs">STATUS</TableHead>
                  <TableHead className="text-muted-foreground text-xs">CPU</TableHead>
                  <TableHead className="text-muted-foreground text-xs">MEMORY</TableHead>
                  <TableHead className="text-muted-foreground text-xs">ACTIVE TASKS</TableHead>
                  <TableHead className="text-muted-foreground text-xs">UPTIME</TableHead>
                  <TableHead className="text-muted-foreground text-xs">VERSION</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {workers.map((worker) => (
                  <TableRow key={worker.name} className="border-border hover:bg-secondary/50">
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Server className="h-4 w-4 text-[#2563eb]" />
                        <span className="font-mono text-sm text-foreground">{worker.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className={`h-2 w-2 rounded-full ${getStatusColor(worker.status)}`} />
                        <span className="text-sm text-foreground capitalize">{worker.status}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-secondary rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              worker.cpu > 85 ? "bg-[#ef4444]" : worker.cpu > 70 ? "bg-[#eab308]" : "bg-[#22c55e]"
                            }`}
                            style={{ width: `${worker.cpu}%` }}
                          />
                        </div>
                        <span className={`text-sm font-medium ${getUsageColor(worker.cpu)}`}>
                          {worker.cpu}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-secondary rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              worker.memory > 85 ? "bg-[#ef4444]" : worker.memory > 70 ? "bg-[#eab308]" : "bg-[#22c55e]"
                            }`}
                            style={{ width: `${worker.memory}%` }}
                          />
                        </div>
                        <span className={`text-sm font-medium ${getUsageColor(worker.memory)}`}>
                          {worker.memory}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {worker.tasks}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {worker.uptime}
                    </TableCell>
                    <TableCell>
                      <code className="text-xs bg-secondary px-2 py-1 rounded">{worker.version}</code>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Queue Metrics */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-foreground">
              Task Queues
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground text-xs">QUEUE</TableHead>
                  <TableHead className="text-muted-foreground text-xs">PENDING</TableHead>
                  <TableHead className="text-muted-foreground text-xs">PROCESSING</TableHead>
                  <TableHead className="text-muted-foreground text-xs">COMPLETED (24h)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {queueMetrics.map((queue) => (
                  <TableRow key={queue.queue} className="border-border hover:bg-secondary/50">
                    <TableCell className="font-medium text-sm text-foreground">
                      {queue.queue}
                    </TableCell>
                    <TableCell>
                      <span className={`text-sm font-medium ${queue.pending > 50 ? "text-[#eab308]" : "text-foreground"}`}>
                        {queue.pending}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-[#2563eb]">{queue.processing}</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-[#22c55e]">{queue.completed.toLocaleString()}</span>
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
