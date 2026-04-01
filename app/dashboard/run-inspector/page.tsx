"use client"

import { TopBar } from "@/components/dashboard/top-bar"
import { StatusBadge } from "@/components/dashboard/status-badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Clock, Calendar, Play, RotateCcw, ExternalLink, AlertTriangle } from "lucide-react"
import Link from "next/link"

const runNodes = [
  { id: "extract", name: "Extract Data", status: "success" as const, duration: "2m 15s", start: "14:32:15", end: "14:34:30" },
  { id: "validate", name: "Validate Schema", status: "success" as const, duration: "45s", start: "14:34:30", end: "14:35:15" },
  { id: "transform", name: "Transform", status: "success" as const, duration: "3m 20s", start: "14:35:15", end: "14:38:35" },
  { id: "enrich", name: "Enrich Data", status: "failed" as const, duration: "1m 45s", start: "14:38:35", end: "14:40:20" },
  { id: "load", name: "Load to DW", status: "pending" as const, duration: "-", start: "-", end: "-" },
  { id: "notify", name: "Send Notification", status: "pending" as const, duration: "-", start: "-", end: "-" },
]

const errorLogs = [
  {
    timestamp: "2026-03-20 14:40:20",
    level: "ERROR",
    node: "enrich",
    message: "Connection timeout while fetching enrichment data from external API",
  },
  {
    timestamp: "2026-03-20 14:40:18",
    level: "WARN",
    node: "enrich",
    message: "Retry attempt 3/3 failed for API call",
  },
  {
    timestamp: "2026-03-20 14:40:10",
    level: "WARN",
    node: "enrich",
    message: "Retry attempt 2/3 failed for API call",
  },
  {
    timestamp: "2026-03-20 14:40:02",
    level: "WARN",
    node: "enrich",
    message: "Retry attempt 1/3 failed for API call",
  },
]

export default function RunInspectorPage() {
  return (
    <div className="flex flex-col h-full">
      <TopBar
        title="Run Inspector"
        subtitle="Deep execution forensics"
        showExport={false}
      />

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Run Summary */}
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-6">
                <Select defaultValue="run_jkl012">
                  <SelectTrigger className="w-64 bg-secondary border-border">
                    <SelectValue placeholder="Select Run" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="run_jkl012">run_jkl012</SelectItem>
                    <SelectItem value="run_abc123">run_abc123</SelectItem>
                    <SelectItem value="run_def456">run_def456</SelectItem>
                  </SelectContent>
                </Select>

                <div className="grid grid-cols-4 gap-8">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">DAG Name</p>
                    <p className="text-sm font-mono text-foreground">report_generator</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Status</p>
                    <StatusBadge status="failed" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                      <Clock className="h-3 w-3" /> Duration
                    </p>
                    <p className="text-sm text-foreground">1m 23s</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> Started
                    </p>
                    <p className="text-sm text-foreground">Mar 20, 14:00:00</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button variant="outline" className="gap-2">
                  <RotateCcw className="h-4 w-4" />
                  Retry Run
                </Button>
                <Button className="gap-2 bg-[#22c55e] hover:bg-[#22c55e]/80 text-white">
                  <Play className="h-4 w-4" />
                  New Run
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Execution Timeline */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-foreground">
              Execution Timeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative">
              {/* Timeline bar */}
              <div className="flex h-12 gap-0.5 rounded overflow-hidden">
                {runNodes.map((node, index) => {
                  const widthPercent = node.status === "pending" ? 10 : 
                    node.status === "success" ? (index === 0 ? 25 : index === 1 ? 10 : 30) : 20
                  
                  return (
                    <div
                      key={node.id}
                      className={`relative h-full flex items-center justify-center text-xs font-medium transition-all hover:opacity-80 cursor-pointer ${
                        node.status === "success"
                          ? "bg-[#22c55e]"
                          : node.status === "failed"
                          ? "bg-[#ef4444]"
                          : node.status === "running"
                          ? "bg-[#2563eb]"
                          : "bg-[#64748b]/50"
                      }`}
                      style={{ width: `${widthPercent}%` }}
                    >
                      <span className="text-white truncate px-2">{node.name}</span>
                    </div>
                  )
                })}
              </div>

              {/* Timeline markers */}
              <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                <span>14:32:15</span>
                <span>14:35:00</span>
                <span>14:37:30</span>
                <span>14:40:20</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="nodes" className="space-y-4">
          <TabsList className="bg-secondary">
            <TabsTrigger value="nodes">Nodes</TabsTrigger>
            <TabsTrigger value="errors" className="gap-1">
              Errors
              <span className="ml-1 px-1.5 py-0.5 text-xs rounded bg-[#ef4444]/20 text-[#ef4444]">
                4
              </span>
            </TabsTrigger>
            <TabsTrigger value="logs">Logs</TabsTrigger>
          </TabsList>

          <TabsContent value="nodes">
            <Card className="bg-card border-border">
              <CardContent className="pt-4">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border hover:bg-transparent">
                      <TableHead className="text-muted-foreground text-xs">NODE NAME</TableHead>
                      <TableHead className="text-muted-foreground text-xs">STATUS</TableHead>
                      <TableHead className="text-muted-foreground text-xs">DURATION</TableHead>
                      <TableHead className="text-muted-foreground text-xs">START TIME</TableHead>
                      <TableHead className="text-muted-foreground text-xs">END TIME</TableHead>
                      <TableHead className="text-muted-foreground text-xs"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {runNodes.map((node) => (
                      <TableRow key={node.id} className="border-border hover:bg-secondary/50">
                        <TableCell className="font-medium text-sm text-foreground">
                          {node.name}
                        </TableCell>
                        <TableCell>
                          <StatusBadge status={node.status} />
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {node.duration}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {node.start}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {node.end}
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm" className="gap-1">
                            <ExternalLink className="h-3 w-3" />
                            Inspect
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="errors">
            <Card className="bg-card border-border">
              <CardContent className="pt-4 space-y-4">
                {/* Error Summary */}
                <div className="flex items-center gap-3 p-4 rounded-lg bg-[#ef4444]/10 border border-[#ef4444]/30">
                  <AlertTriangle className="h-5 w-5 text-[#ef4444]" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Run failed at node: Enrich Data
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Connection timeout after 3 retry attempts
                    </p>
                  </div>
                </div>

                {/* Error Logs */}
                <div className="space-y-2">
                  {errorLogs.map((log, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4 p-3 rounded bg-secondary/50 font-mono text-xs"
                    >
                      <span className="text-muted-foreground whitespace-nowrap">
                        {log.timestamp}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded font-medium ${
                          log.level === "ERROR"
                            ? "bg-[#ef4444]/20 text-[#ef4444]"
                            : "bg-[#eab308]/20 text-[#eab308]"
                        }`}
                      >
                        {log.level}
                      </span>
                      <span className="text-[#2563eb]">[{log.node}]</span>
                      <span className="text-foreground">{log.message}</span>
                    </div>
                  ))}
                </div>

                {/* Stack Trace */}
                <div className="p-4 rounded bg-secondary font-mono text-xs">
                  <p className="text-muted-foreground mb-2">Stack Trace:</p>
                  <pre className="text-foreground overflow-x-auto">
{`ConnectionTimeoutError: Failed to connect to enrichment-api.internal:8080
    at EnrichmentClient.fetchData (enrichment.ts:45:11)
    at async DataEnricher.process (enricher.ts:23:18)
    at async NodeExecutor.run (executor.ts:156:5)
    at async DAGRunner.executeNode (runner.ts:89:12)`}
                  </pre>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="logs">
            <Card className="bg-card border-border">
              <CardContent className="pt-4">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-muted-foreground">
                    View full logs for this run
                  </p>
                  <Link href="/dashboard/logs?run=run_jkl012">
                    <Button variant="outline" className="gap-2">
                      <ExternalLink className="h-4 w-4" />
                      Open in Logs Viewer
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
