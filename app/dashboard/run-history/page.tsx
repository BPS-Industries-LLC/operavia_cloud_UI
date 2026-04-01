"use client"

import { TopBar } from "@/components/dashboard/top-bar"
import { StatusBadge } from "@/components/dashboard/status-badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Search, Filter, ChevronRight } from "lucide-react"
import Link from "next/link"

const runHistory = [
  {
    id: "run_abc123",
    dagName: "data_pipeline_v2",
    status: "success" as const,
    duration: "2m 34s",
    triggerType: "scheduled",
    startedAt: "2026-03-20 14:32:15",
    finishedAt: "2026-03-20 14:34:49",
  },
  {
    id: "run_def456",
    dagName: "ml_training_job",
    status: "running" as const,
    duration: "5m 12s",
    triggerType: "manual",
    startedAt: "2026-03-20 14:30:00",
    finishedAt: "-",
  },
  {
    id: "run_ghi789",
    dagName: "etl_daily_batch",
    status: "success" as const,
    duration: "12m 45s",
    triggerType: "scheduled",
    startedAt: "2026-03-20 14:15:00",
    finishedAt: "2026-03-20 14:27:45",
  },
  {
    id: "run_jkl012",
    dagName: "report_generator",
    status: "failed" as const,
    duration: "1m 23s",
    triggerType: "api",
    startedAt: "2026-03-20 14:00:00",
    finishedAt: "2026-03-20 14:01:23",
  },
  {
    id: "run_mno345",
    dagName: "sync_external_api",
    status: "success" as const,
    duration: "45s",
    triggerType: "scheduled",
    startedAt: "2026-03-20 13:30:00",
    finishedAt: "2026-03-20 13:30:45",
  },
  {
    id: "run_pqr678",
    dagName: "data_pipeline_v2",
    status: "success" as const,
    duration: "2m 28s",
    triggerType: "scheduled",
    startedAt: "2026-03-20 12:32:15",
    finishedAt: "2026-03-20 12:34:43",
  },
  {
    id: "run_stu901",
    dagName: "ml_training_job",
    status: "success" as const,
    duration: "4m 55s",
    triggerType: "manual",
    startedAt: "2026-03-20 11:00:00",
    finishedAt: "2026-03-20 11:04:55",
  },
  {
    id: "run_vwx234",
    dagName: "data_cleanup",
    status: "warning" as const,
    duration: "8m 12s",
    triggerType: "scheduled",
    startedAt: "2026-03-20 10:00:00",
    finishedAt: "2026-03-20 10:08:12",
  },
]

// Heatmap data (hours x days)
const heatmapData = [
  [2, 3, 5, 8, 12, 15, 18, 14, 10, 8, 6, 4],
  [3, 4, 6, 10, 14, 18, 20, 16, 12, 9, 7, 5],
  [4, 5, 8, 12, 16, 20, 22, 18, 14, 10, 8, 6],
  [2, 3, 5, 8, 12, 16, 18, 14, 10, 8, 5, 3],
  [1, 2, 4, 6, 10, 14, 16, 12, 8, 6, 4, 2],
]

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"]
const hours = ["6am", "8am", "10am", "12pm", "2pm", "4pm", "6pm", "8pm", "10pm", "12am", "2am", "4am"]

function getHeatmapColor(value: number) {
  if (value < 5) return "bg-[#2563eb]/10"
  if (value < 10) return "bg-[#2563eb]/30"
  if (value < 15) return "bg-[#2563eb]/50"
  if (value < 20) return "bg-[#2563eb]/70"
  return "bg-[#2563eb]"
}

export default function RunHistoryPage() {
  return (
    <div className="flex flex-col h-full">
      <TopBar
        title="Run History"
        subtitle="Chronological view of all workflow executions"
      />

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Heatmap */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-foreground">
              Execution Heatmap (Last 5 Days)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <div className="flex flex-col gap-1 pr-2">
                {days.map((day) => (
                  <div key={day} className="h-6 flex items-center text-xs text-muted-foreground">
                    {day}
                  </div>
                ))}
              </div>
              <div className="flex-1">
                <div className="flex gap-1 mb-1">
                  {hours.map((hour) => (
                    <div key={hour} className="flex-1 text-center text-xs text-muted-foreground">
                      {hour}
                    </div>
                  ))}
                </div>
                <div className="flex flex-col gap-1">
                  {heatmapData.map((row, rowIndex) => (
                    <div key={rowIndex} className="flex gap-1">
                      {row.map((value, colIndex) => (
                        <div
                          key={colIndex}
                          className={`flex-1 h-6 rounded ${getHeatmapColor(value)} transition-colors hover:ring-1 hover:ring-[#2563eb] cursor-pointer`}
                          title={`${days[rowIndex]} ${hours[colIndex]}: ${value} runs`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 mt-4 text-xs text-muted-foreground">
              <span>Less</span>
              <div className="flex gap-1">
                <div className="w-4 h-4 rounded bg-[#2563eb]/10" />
                <div className="w-4 h-4 rounded bg-[#2563eb]/30" />
                <div className="w-4 h-4 rounded bg-[#2563eb]/50" />
                <div className="w-4 h-4 rounded bg-[#2563eb]/70" />
                <div className="w-4 h-4 rounded bg-[#2563eb]" />
              </div>
              <span>More</span>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card className="bg-card border-border">
          <CardContent className="pt-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="relative flex-1 min-w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by DAG name or Run ID..."
                  className="pl-9 bg-secondary border-border"
                />
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-40 bg-secondary border-border">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="success">Success</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                  <SelectItem value="running">Running</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger className="w-40 bg-secondary border-border">
                  <SelectValue placeholder="Trigger Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Triggers</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="manual">Manual</SelectItem>
                  <SelectItem value="api">API</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" />
                More Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Run History Table */}
        <Card className="bg-card border-border">
          <CardContent className="pt-4">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground text-xs">DAG NAME</TableHead>
                  <TableHead className="text-muted-foreground text-xs">RUN ID</TableHead>
                  <TableHead className="text-muted-foreground text-xs">STATUS</TableHead>
                  <TableHead className="text-muted-foreground text-xs">DURATION</TableHead>
                  <TableHead className="text-muted-foreground text-xs">TRIGGER</TableHead>
                  <TableHead className="text-muted-foreground text-xs">STARTED AT</TableHead>
                  <TableHead className="text-muted-foreground text-xs">FINISHED AT</TableHead>
                  <TableHead className="text-muted-foreground text-xs"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {runHistory.map((run) => (
                  <TableRow key={run.id} className="border-border hover:bg-secondary/50">
                    <TableCell className="font-mono text-sm text-foreground">
                      {run.dagName}
                    </TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {run.id}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={run.status} />
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {run.duration}
                    </TableCell>
                    <TableCell>
                      <span className="text-xs px-2 py-1 rounded bg-secondary text-muted-foreground capitalize">
                        {run.triggerType}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {run.startedAt}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {run.finishedAt}
                    </TableCell>
                    <TableCell>
                      <Link href={`/dashboard/run-inspector?id=${run.id}`}>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </Link>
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
