"use client"

import { TopBar } from "@/components/dashboard/top-bar"
import { StatusBadge } from "@/components/dashboard/status-badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Play, ZoomIn, ZoomOut, Maximize2, Clock, Calendar, GitBranch } from "lucide-react"

const dagNodes = [
  { id: "extract", name: "Extract Data", status: "success", duration: "2m 15s" },
  { id: "validate", name: "Validate Schema", status: "success", duration: "45s" },
  { id: "transform", name: "Transform", status: "success", duration: "3m 20s" },
  { id: "enrich", name: "Enrich Data", status: "running", duration: "1m 45s" },
  { id: "load", name: "Load to DW", status: "pending", duration: "-" },
  { id: "notify", name: "Send Notification", status: "pending", duration: "-" },
]

export default function DAGViewerPage() {
  return (
    <div className="flex flex-col h-full">
      <TopBar
        title="DAG Viewer"
        subtitle="Visual workflow map and execution state"
        showExport={false}
      />

      <div className="flex-1 overflow-hidden p-6 flex gap-6">
        {/* Main Graph Panel */}
        <Card className="flex-1 bg-card border-border">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <div className="flex items-center gap-4">
              <Select defaultValue="data_pipeline_v2">
                <SelectTrigger className="w-64 bg-secondary border-border">
                  <SelectValue placeholder="Select DAG" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="data_pipeline_v2">data_pipeline_v2</SelectItem>
                  <SelectItem value="ml_training_job">ml_training_job</SelectItem>
                  <SelectItem value="etl_daily_batch">etl_daily_batch</SelectItem>
                </SelectContent>
              </Select>
              <Badge variant="outline" className="bg-[#2563eb]/20 text-[#2563eb] border-[#2563eb]/30">
                v2.4.1
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon">
                <ZoomOut className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <ZoomIn className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Maximize2 className="h-4 w-4" />
              </Button>
              <Button className="gap-2 bg-[#22c55e] hover:bg-[#22c55e]/80 text-white">
                <Play className="h-4 w-4" />
                Run DAG
              </Button>
            </div>
          </CardHeader>
          <CardContent className="h-[calc(100%-80px)] relative">
            {/* DAG Graph Visualization */}
            <div className="absolute inset-0 flex items-center justify-center">
              <svg className="w-full h-full" viewBox="0 0 800 400">
                {/* Connection Lines */}
                <defs>
                  <marker
                    id="arrowhead"
                    markerWidth="10"
                    markerHeight="7"
                    refX="9"
                    refY="3.5"
                    orient="auto"
                  >
                    <polygon points="0 0, 10 3.5, 0 7" fill="#2563eb" />
                  </marker>
                </defs>

                {/* Lines */}
                <line x1="170" y1="100" x2="270" y2="100" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrowhead)" />
                <line x1="170" y1="100" x2="270" y2="200" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrowhead)" />
                <line x1="370" y1="100" x2="470" y2="150" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrowhead)" />
                <line x1="370" y1="200" x2="470" y2="150" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrowhead)" />
                <line x1="570" y1="150" x2="670" y2="100" stroke="#64748b" strokeWidth="2" strokeDasharray="4" markerEnd="url(#arrowhead)" />
                <line x1="570" y1="150" x2="670" y2="200" stroke="#64748b" strokeWidth="2" strokeDasharray="4" markerEnd="url(#arrowhead)" />

                {/* Nodes */}
                {/* Extract */}
                <g transform="translate(50, 70)">
                  <rect width="120" height="60" rx="8" fill="#22c55e" fillOpacity="0.2" stroke="#22c55e" strokeWidth="2" />
                  <text x="60" y="30" textAnchor="middle" fill="#22c55e" fontSize="12" fontWeight="500">Extract Data</text>
                  <text x="60" y="45" textAnchor="middle" fill="#64748b" fontSize="10">2m 15s</text>
                </g>

                {/* Validate */}
                <g transform="translate(270, 70)">
                  <rect width="100" height="60" rx="8" fill="#22c55e" fillOpacity="0.2" stroke="#22c55e" strokeWidth="2" />
                  <text x="50" y="30" textAnchor="middle" fill="#22c55e" fontSize="12" fontWeight="500">Validate</text>
                  <text x="50" y="45" textAnchor="middle" fill="#64748b" fontSize="10">45s</text>
                </g>

                {/* Transform */}
                <g transform="translate(270, 170)">
                  <rect width="100" height="60" rx="8" fill="#22c55e" fillOpacity="0.2" stroke="#22c55e" strokeWidth="2" />
                  <text x="50" y="30" textAnchor="middle" fill="#22c55e" fontSize="12" fontWeight="500">Transform</text>
                  <text x="50" y="45" textAnchor="middle" fill="#64748b" fontSize="10">3m 20s</text>
                </g>

                {/* Enrich */}
                <g transform="translate(470, 120)">
                  <rect width="100" height="60" rx="8" fill="#2563eb" fillOpacity="0.2" stroke="#2563eb" strokeWidth="2">
                    <animate attributeName="stroke-opacity" values="0.5;1;0.5" dur="1.5s" repeatCount="indefinite" />
                  </rect>
                  <text x="50" y="30" textAnchor="middle" fill="#2563eb" fontSize="12" fontWeight="500">Enrich</text>
                  <text x="50" y="45" textAnchor="middle" fill="#64748b" fontSize="10">Running...</text>
                </g>

                {/* Load */}
                <g transform="translate(670, 70)">
                  <rect width="100" height="60" rx="8" fill="#64748b" fillOpacity="0.1" stroke="#64748b" strokeWidth="2" strokeDasharray="4" />
                  <text x="50" y="30" textAnchor="middle" fill="#64748b" fontSize="12" fontWeight="500">Load</text>
                  <text x="50" y="45" textAnchor="middle" fill="#64748b" fontSize="10">Pending</text>
                </g>

                {/* Notify */}
                <g transform="translate(670, 170)">
                  <rect width="100" height="60" rx="8" fill="#64748b" fillOpacity="0.1" stroke="#64748b" strokeWidth="2" strokeDasharray="4" />
                  <text x="50" y="30" textAnchor="middle" fill="#64748b" fontSize="12" fontWeight="500">Notify</text>
                  <text x="50" y="45" textAnchor="middle" fill="#64748b" fontSize="10">Pending</text>
                </g>
              </svg>
            </div>
          </CardContent>
        </Card>

        {/* Metadata Sidebar */}
        <Card className="w-80 bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-foreground">
              DAG Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* DAG Info */}
            <div className="space-y-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">DAG Name</p>
                <p className="text-sm font-mono text-foreground">data_pipeline_v2</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Version</p>
                <p className="text-sm text-foreground">v2.4.1</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Description</p>
                <p className="text-sm text-muted-foreground">
                  Main data pipeline for processing daily ETL jobs and enrichment
                </p>
              </div>
            </div>

            {/* Run Status */}
            <div className="space-y-3 pt-4 border-t border-border">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Last Run Status</span>
                <StatusBadge status="running" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="h-3 w-3" /> Duration
                </span>
                <span className="text-sm text-foreground">7m 25s</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> Next Run
                </span>
                <span className="text-sm text-foreground">In 2h 15m</span>
              </div>
            </div>

            {/* Nodes List */}
            <div className="space-y-2 pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground mb-3">Nodes</p>
              {dagNodes.map((node) => (
                <div
                  key={node.id}
                  className="flex items-center justify-between py-2 px-3 rounded-md bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <GitBranch className="h-3 w-3 text-muted-foreground" />
                    <span className="text-xs text-foreground">{node.name}</span>
                  </div>
                  <StatusBadge
                    status={node.status as "success" | "running" | "pending"}
                    showIcon={false}
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
