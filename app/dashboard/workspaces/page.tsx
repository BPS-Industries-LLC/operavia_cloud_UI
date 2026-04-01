"use client"

import { TopBar } from "@/components/dashboard/top-bar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Users, GitBranch, Activity, Settings } from "lucide-react"

const workspaces = [
  {
    name: "Production",
    description: "Main production environment",
    members: 12,
    dags: 45,
    status: "active",
    lastActivity: "2 min ago",
  },
  {
    name: "Staging",
    description: "Pre-production testing environment",
    members: 8,
    dags: 38,
    status: "active",
    lastActivity: "15 min ago",
  },
  {
    name: "Development",
    description: "Development and testing environment",
    members: 15,
    dags: 62,
    status: "active",
    lastActivity: "1 hr ago",
  },
  {
    name: "ML Experiments",
    description: "Machine learning experimentation workspace",
    members: 5,
    dags: 28,
    status: "active",
    lastActivity: "3 hr ago",
  },
]

export default function WorkspacesPage() {
  return (
    <div className="flex flex-col h-full">
      <TopBar
        title="Workspaces"
        subtitle="Manage your workflow environments"
        showExport={false}
      />

      <div className="flex-1 overflow-y-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-foreground">All Workspaces</h2>
            <p className="text-sm text-muted-foreground">
              {workspaces.length} workspaces in your organization
            </p>
          </div>
          <Button className="gap-2 bg-[#2563eb] hover:bg-[#2563eb]/80 text-white">
            <Plus className="h-4 w-4" />
            New Workspace
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workspaces.map((workspace) => (
            <Card
              key={workspace.name}
              className="bg-card border-border hover:border-[#2563eb]/30 transition-colors cursor-pointer"
            >
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-base font-semibold text-foreground">
                      {workspace.name}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      {workspace.description}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className="bg-[#22c55e]/20 text-[#22c55e] border-[#22c55e]/30"
                  >
                    {workspace.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-foreground">{workspace.members}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <GitBranch className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-foreground">{workspace.dags}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{workspace.lastActivity}</span>
                  </div>
                </div>
                <div className="flex items-center justify-end pt-3 border-t border-border">
                  <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground">
                    <Settings className="h-4 w-4" />
                    Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
