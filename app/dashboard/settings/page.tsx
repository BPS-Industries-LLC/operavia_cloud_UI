"use client"

import { TopBar } from "@/components/dashboard/top-bar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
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
import {
  Users,
  Mail,
  Shield,
  Link2,
  Webhook,
  Variable,
  Plus,
  Trash2,
  Edit2,
  Crown,
  Eye,
  EyeOff,
} from "lucide-react"
import { useState } from "react"

const members = [
  { name: "John Doe", email: "john@company.com", role: "owner", lastActive: "2 min ago" },
  { name: "Jane Smith", email: "jane@company.com", role: "admin", lastActive: "1 hr ago" },
  { name: "Bob Johnson", email: "bob@company.com", role: "developer", lastActive: "3 hr ago" },
  { name: "Alice Brown", email: "alice@company.com", role: "viewer", lastActive: "1 day ago" },
]

const webhooks = [
  { id: "wh_1", url: "https://api.slack.com/webhooks/...", events: ["run.completed", "run.failed"], status: "active" },
  { id: "wh_2", url: "https://hooks.datadog.com/...", events: ["run.failed"], status: "active" },
]

const envVars = [
  { key: "DATABASE_URL", value: "postgres://...", masked: true },
  { key: "API_SECRET", value: "sk_live_...", masked: true },
  { key: "SLACK_WEBHOOK", value: "https://hooks.slack.com/...", masked: true },
  { key: "LOG_LEVEL", value: "info", masked: false },
]

export default function SettingsPage() {
  const [showEnvVars, setShowEnvVars] = useState<Record<string, boolean>>({})

  const toggleEnvVar = (key: string) => {
    setShowEnvVars((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="flex flex-col h-full">
      <TopBar
        title="Workspace Settings"
        subtitle="Manage your workspace configuration"
        showExport={false}
        showDateFilter={false}
        showRefresh={false}
      />

      <div className="flex-1 overflow-y-auto p-6">
        <Tabs defaultValue="general" className="space-y-6">
          <TabsList className="bg-secondary">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="members">Members</TabsTrigger>
            <TabsTrigger value="integrations">Integrations</TabsTrigger>
            <TabsTrigger value="webhooks">Webhooks</TabsTrigger>
            <TabsTrigger value="env-vars">Environment</TabsTrigger>
          </TabsList>

          {/* General Settings */}
          <TabsContent value="general" className="space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-sm font-medium text-foreground">
                  Workspace Information
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  Basic information about your workspace
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="workspace-name">Workspace Name</Label>
                    <Input
                      id="workspace-name"
                      defaultValue="Production"
                      className="bg-secondary border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="workspace-slug">Workspace Slug</Label>
                    <Input
                      id="workspace-slug"
                      defaultValue="production"
                      className="bg-secondary border-border"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your workspace..."
                    defaultValue="Main production environment for data pipelines and ML workloads"
                    className="bg-secondary border-border"
                  />
                </div>
                <div className="flex justify-end">
                  <Button className="bg-[#2563eb] hover:bg-[#2563eb]/80 text-white">
                    Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-sm font-medium text-foreground">
                  Notifications
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  Configure notification preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Email Notifications</p>
                    <p className="text-xs text-muted-foreground">
                      Receive email alerts for failed runs
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Slack Notifications</p>
                    <p className="text-xs text-muted-foreground">
                      Send notifications to Slack
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Weekly Digest</p>
                    <p className="text-xs text-muted-foreground">
                      Receive weekly summary of activity
                    </p>
                  </div>
                  <Switch />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Members */}
          <TabsContent value="members">
            <Card className="bg-card border-border">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-sm font-medium text-foreground">
                    Team Members
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground">
                    Manage who has access to this workspace
                  </CardDescription>
                </div>
                <Button className="gap-2 bg-[#2563eb] hover:bg-[#2563eb]/80 text-white">
                  <Plus className="h-4 w-4" />
                  Invite Member
                </Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-border hover:bg-transparent">
                      <TableHead className="text-muted-foreground text-xs">MEMBER</TableHead>
                      <TableHead className="text-muted-foreground text-xs">ROLE</TableHead>
                      <TableHead className="text-muted-foreground text-xs">LAST ACTIVE</TableHead>
                      <TableHead className="text-muted-foreground text-xs text-right">ACTIONS</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {members.map((member) => (
                      <TableRow key={member.email} className="border-border hover:bg-secondary/50">
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-[#2563eb]/20 flex items-center justify-center">
                              <span className="text-sm font-medium text-[#2563eb]">
                                {member.name.charAt(0)}
                              </span>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-foreground">
                                {member.name}
                              </p>
                              <p className="text-xs text-muted-foreground">{member.email}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={
                              member.role === "owner"
                                ? "bg-[#eab308]/20 text-[#eab308] border-[#eab308]/30"
                                : member.role === "admin"
                                ? "bg-[#2563eb]/20 text-[#2563eb] border-[#2563eb]/30"
                                : "bg-secondary text-muted-foreground"
                            }
                          >
                            {member.role === "owner" && <Crown className="h-3 w-3 mr-1" />}
                            {member.role}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {member.lastActive}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Edit2 className="h-4 w-4" />
                            </Button>
                            {member.role !== "owner" && (
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-[#ef4444] hover:text-[#ef4444] hover:bg-[#ef4444]/10"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Integrations */}
          <TabsContent value="integrations">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { name: "Slack", description: "Send notifications to Slack channels", connected: true, icon: "S" },
                { name: "GitHub", description: "Sync DAGs from GitHub repositories", connected: true, icon: "G" },
                { name: "PagerDuty", description: "Alert on-call teams for failures", connected: false, icon: "P" },
                { name: "Datadog", description: "Export metrics and logs", connected: false, icon: "D" },
              ].map((integration) => (
                <Card key={integration.name} className="bg-card border-border">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="h-12 w-12 rounded-lg bg-secondary flex items-center justify-center">
                          <span className="text-lg font-bold text-foreground">
                            {integration.icon}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-medium text-foreground">{integration.name}</h3>
                          <p className="text-xs text-muted-foreground mt-1">
                            {integration.description}
                          </p>
                        </div>
                      </div>
                      {integration.connected ? (
                        <Badge variant="outline" className="bg-[#22c55e]/20 text-[#22c55e] border-[#22c55e]/30">
                          Connected
                        </Badge>
                      ) : (
                        <Button variant="outline" size="sm">
                          Connect
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Webhooks */}
          <TabsContent value="webhooks">
            <Card className="bg-card border-border">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-sm font-medium text-foreground">
                    Webhook Endpoints
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground">
                    Send HTTP requests when events occur
                  </CardDescription>
                </div>
                <Button className="gap-2 bg-[#2563eb] hover:bg-[#2563eb]/80 text-white">
                  <Plus className="h-4 w-4" />
                  Add Webhook
                </Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-border hover:bg-transparent">
                      <TableHead className="text-muted-foreground text-xs">ENDPOINT</TableHead>
                      <TableHead className="text-muted-foreground text-xs">EVENTS</TableHead>
                      <TableHead className="text-muted-foreground text-xs">STATUS</TableHead>
                      <TableHead className="text-muted-foreground text-xs text-right">ACTIONS</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {webhooks.map((webhook) => (
                      <TableRow key={webhook.id} className="border-border hover:bg-secondary/50">
                        <TableCell>
                          <code className="text-xs bg-secondary px-2 py-1 rounded font-mono">
                            {webhook.url}
                          </code>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            {webhook.events.map((event) => (
                              <Badge key={event} variant="outline" className="text-xs">
                                {event}
                              </Badge>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className="bg-[#22c55e]/20 text-[#22c55e] border-[#22c55e]/30"
                          >
                            {webhook.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-[#ef4444] hover:text-[#ef4444] hover:bg-[#ef4444]/10"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Environment Variables */}
          <TabsContent value="env-vars">
            <Card className="bg-card border-border">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-sm font-medium text-foreground">
                    Environment Variables
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground">
                    Secure variables available to your DAGs
                  </CardDescription>
                </div>
                <Button className="gap-2 bg-[#2563eb] hover:bg-[#2563eb]/80 text-white">
                  <Plus className="h-4 w-4" />
                  Add Variable
                </Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-border hover:bg-transparent">
                      <TableHead className="text-muted-foreground text-xs">KEY</TableHead>
                      <TableHead className="text-muted-foreground text-xs">VALUE</TableHead>
                      <TableHead className="text-muted-foreground text-xs text-right">ACTIONS</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {envVars.map((envVar) => (
                      <TableRow key={envVar.key} className="border-border hover:bg-secondary/50">
                        <TableCell>
                          <code className="text-sm font-mono text-[#2563eb]">{envVar.key}</code>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <code className="text-xs bg-secondary px-2 py-1 rounded font-mono">
                              {showEnvVars[envVar.key] || !envVar.masked
                                ? envVar.value
                                : "••••••••••••••••"}
                            </code>
                            {envVar.masked && (
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6"
                                onClick={() => toggleEnvVar(envVar.key)}
                              >
                                {showEnvVars[envVar.key] ? (
                                  <EyeOff className="h-3 w-3" />
                                ) : (
                                  <Eye className="h-3 w-3" />
                                )}
                              </Button>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Edit2 className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-[#ef4444] hover:text-[#ef4444] hover:bg-[#ef4444]/10"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
