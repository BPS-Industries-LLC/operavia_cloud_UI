"use client"

import { TopBar } from "@/components/dashboard/top-bar"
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
import { Search, Pause, Play, Download, Filter, Terminal } from "lucide-react"
import { useState } from "react"

const logs = [
  { timestamp: "2026-03-20 14:40:20.123", severity: "ERROR", source: "enrich", message: "Connection timeout while fetching enrichment data from external API" },
  { timestamp: "2026-03-20 14:40:18.456", severity: "WARN", source: "enrich", message: "Retry attempt 3/3 failed for API call to enrichment-api.internal:8080" },
  { timestamp: "2026-03-20 14:40:10.789", severity: "WARN", source: "enrich", message: "Retry attempt 2/3 failed for API call" },
  { timestamp: "2026-03-20 14:40:02.012", severity: "WARN", source: "enrich", message: "Retry attempt 1/3 failed for API call" },
  { timestamp: "2026-03-20 14:39:55.345", severity: "INFO", source: "enrich", message: "Starting data enrichment process with 1,234 records" },
  { timestamp: "2026-03-20 14:38:35.678", severity: "INFO", source: "transform", message: "Transform completed successfully. Processed 1,234 records in 3m 20s" },
  { timestamp: "2026-03-20 14:38:30.901", severity: "DEBUG", source: "transform", message: "Finalizing transformation batch 5/5" },
  { timestamp: "2026-03-20 14:38:15.234", severity: "DEBUG", source: "transform", message: "Processing transformation batch 4/5" },
  { timestamp: "2026-03-20 14:37:45.567", severity: "DEBUG", source: "transform", message: "Processing transformation batch 3/5" },
  { timestamp: "2026-03-20 14:37:15.890", severity: "DEBUG", source: "transform", message: "Processing transformation batch 2/5" },
  { timestamp: "2026-03-20 14:36:45.123", severity: "DEBUG", source: "transform", message: "Processing transformation batch 1/5" },
  { timestamp: "2026-03-20 14:35:15.456", severity: "INFO", source: "transform", message: "Starting data transformation with schema v2.4.1" },
  { timestamp: "2026-03-20 14:35:15.123", severity: "INFO", source: "validate", message: "Schema validation passed. All 1,234 records are valid" },
  { timestamp: "2026-03-20 14:34:30.789", severity: "INFO", source: "validate", message: "Starting schema validation" },
  { timestamp: "2026-03-20 14:34:30.456", severity: "INFO", source: "extract", message: "Data extraction completed. Retrieved 1,234 records from source" },
  { timestamp: "2026-03-20 14:32:15.123", severity: "INFO", source: "extract", message: "Starting data extraction from source: production_db" },
  { timestamp: "2026-03-20 14:32:15.000", severity: "INFO", source: "runner", message: "DAG run_jkl012 started for report_generator" },
]

function getSeverityStyle(severity: string) {
  switch (severity) {
    case "ERROR":
      return "bg-[#ef4444]/20 text-[#ef4444]"
    case "WARN":
      return "bg-[#eab308]/20 text-[#eab308]"
    case "INFO":
      return "bg-[#2563eb]/20 text-[#2563eb]"
    case "DEBUG":
      return "bg-[#64748b]/20 text-[#64748b]"
    default:
      return "bg-[#64748b]/20 text-[#64748b]"
  }
}

export default function LogsViewerPage() {
  const [isPaused, setIsPaused] = useState(false)
  const [autoScroll, setAutoScroll] = useState(true)

  return (
    <div className="flex flex-col h-full">
      <TopBar
        title="Logs Viewer"
        subtitle="Real-time streaming logs"
        showExport={false}
      />

      <div className="flex-1 overflow-hidden p-6 flex flex-col gap-4">
        {/* Filters */}
        <Card className="bg-card border-border">
          <CardContent className="pt-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="relative flex-1 min-w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search logs..."
                  className="pl-9 bg-secondary border-border"
                />
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-40 bg-secondary border-border">
                  <SelectValue placeholder="DAG" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All DAGs</SelectItem>
                  <SelectItem value="report_generator">report_generator</SelectItem>
                  <SelectItem value="data_pipeline_v2">data_pipeline_v2</SelectItem>
                  <SelectItem value="ml_training_job">ml_training_job</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger className="w-40 bg-secondary border-border">
                  <SelectValue placeholder="Severity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Severity</SelectItem>
                  <SelectItem value="error">Error</SelectItem>
                  <SelectItem value="warn">Warning</SelectItem>
                  <SelectItem value="info">Info</SelectItem>
                  <SelectItem value="debug">Debug</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger className="w-40 bg-secondary border-border">
                  <SelectValue placeholder="Node" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Nodes</SelectItem>
                  <SelectItem value="extract">extract</SelectItem>
                  <SelectItem value="validate">validate</SelectItem>
                  <SelectItem value="transform">transform</SelectItem>
                  <SelectItem value="enrich">enrich</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" />
                More Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Log Stream */}
        <Card className="flex-1 bg-card border-border overflow-hidden flex flex-col">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-[#2563eb]" />
              <CardTitle className="text-sm font-medium text-foreground">
                Log Stream
              </CardTitle>
              {!isPaused && (
                <span className="flex items-center gap-1 text-xs text-[#22c55e]">
                  <span className="h-2 w-2 rounded-full bg-[#22c55e] animate-pulse" />
                  Live
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="gap-1"
                onClick={() => setAutoScroll(!autoScroll)}
              >
                Auto-scroll: {autoScroll ? "On" : "Off"}
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="gap-1"
                onClick={() => setIsPaused(!isPaused)}
              >
                {isPaused ? (
                  <>
                    <Play className="h-3 w-3" />
                    Resume
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3" />
                    Pause
                  </>
                )}
              </Button>
              <Button variant="outline" size="sm" className="gap-1">
                <Download className="h-3 w-3" />
                Export
              </Button>
            </div>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto font-mono text-sm bg-[#0a0a0a] rounded-b-lg">
            <div className="space-y-1 p-2">
              {logs.map((log, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 py-1 px-2 rounded hover:bg-white/5 transition-colors"
                >
                  <span className="text-[#64748b] whitespace-nowrap text-xs">
                    {log.timestamp}
                  </span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-xs font-medium whitespace-nowrap ${getSeverityStyle(
                      log.severity
                    )}`}
                  >
                    {log.severity.padEnd(5)}
                  </span>
                  <span className="text-[#14b8a6] whitespace-nowrap text-xs">
                    [{log.source}]
                  </span>
                  <span className="text-foreground text-xs flex-1 break-all">
                    {log.message}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Bottom status bar */}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Showing {logs.length} log entries</span>
          <span>Last updated: {new Date().toLocaleTimeString()}</span>
        </div>
      </div>
    </div>
  )
}
