"use client"

import { TopBar } from "@/components/dashboard/top-bar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Checkbox } from "@/components/ui/checkbox"
import { Plus, Key, Copy, Trash2, Eye, EyeOff, AlertTriangle } from "lucide-react"
import { useState } from "react"

const apiKeys = [
  {
    id: "key_1",
    label: "Production API",
    key: "op_prod_sk_****************************1a2b",
    createdAt: "2026-02-15",
    lastUsed: "2 min ago",
    permissions: ["read", "write", "admin"],
  },
  {
    id: "key_2",
    label: "CI/CD Pipeline",
    key: "op_ci_sk_****************************3c4d",
    createdAt: "2026-02-20",
    lastUsed: "1 hr ago",
    permissions: ["read", "write"],
  },
  {
    id: "key_3",
    label: "Monitoring Service",
    key: "op_mon_sk_****************************5e6f",
    createdAt: "2026-03-01",
    lastUsed: "5 min ago",
    permissions: ["read"],
  },
  {
    id: "key_4",
    label: "Development",
    key: "op_dev_sk_****************************7g8h",
    createdAt: "2026-03-10",
    lastUsed: "3 days ago",
    permissions: ["read", "write"],
  },
]

const permissions = [
  { id: "read", label: "Read", description: "View DAGs, runs, and logs" },
  { id: "write", label: "Write", description: "Create and modify DAGs, trigger runs" },
  { id: "admin", label: "Admin", description: "Manage API keys and settings" },
]

export default function APIKeysPage() {
  const [showKey, setShowKey] = useState<string | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  return (
    <div className="flex flex-col h-full">
      <TopBar
        title="API Keys"
        subtitle="Manage programmatic access to your workspace"
        showExport={false}
        showDateFilter={false}
      />

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Security Notice */}
        <Card className="bg-[#eab308]/10 border-[#eab308]/30">
          <CardContent className="pt-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-[#eab308] mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground">
                  Keep your API keys secure
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Never share your API keys in public repositories or client-side code. 
                  Rotate keys regularly and revoke unused keys.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* API Keys Table */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-sm font-medium text-foreground">
                Your API Keys
              </CardTitle>
              <CardDescription className="text-xs text-muted-foreground">
                {apiKeys.length} active keys
              </CardDescription>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 bg-[#2563eb] hover:bg-[#2563eb]/80 text-white">
                  <Plus className="h-4 w-4" />
                  Create API Key
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-card border-border">
                <DialogHeader>
                  <DialogTitle>Create New API Key</DialogTitle>
                  <DialogDescription>
                    Create a new API key for programmatic access to your workspace.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="key-label">Key Label</Label>
                    <Input
                      id="key-label"
                      placeholder="e.g., Production API"
                      className="bg-secondary border-border"
                    />
                  </div>
                  <div className="space-y-3">
                    <Label>Permissions</Label>
                    {permissions.map((perm) => (
                      <div key={perm.id} className="flex items-start gap-3">
                        <Checkbox id={perm.id} className="mt-1" />
                        <div>
                          <label
                            htmlFor={perm.id}
                            className="text-sm font-medium text-foreground cursor-pointer"
                          >
                            {perm.label}
                          </label>
                          <p className="text-xs text-muted-foreground">
                            {perm.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button className="bg-[#2563eb] hover:bg-[#2563eb]/80 text-white">
                    Create Key
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground text-xs">LABEL</TableHead>
                  <TableHead className="text-muted-foreground text-xs">KEY</TableHead>
                  <TableHead className="text-muted-foreground text-xs">CREATED</TableHead>
                  <TableHead className="text-muted-foreground text-xs">LAST USED</TableHead>
                  <TableHead className="text-muted-foreground text-xs">PERMISSIONS</TableHead>
                  <TableHead className="text-muted-foreground text-xs text-right">ACTIONS</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {apiKeys.map((apiKey) => (
                  <TableRow key={apiKey.id} className="border-border hover:bg-secondary/50">
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Key className="h-4 w-4 text-[#2563eb]" />
                        <span className="font-medium text-sm text-foreground">
                          {apiKey.label}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <code className="text-xs bg-secondary px-2 py-1 rounded font-mono">
                          {showKey === apiKey.id
                            ? apiKey.key.replace(/\*+/, "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6")
                            : apiKey.key}
                        </code>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() =>
                            setShowKey(showKey === apiKey.id ? null : apiKey.id)
                          }
                        >
                          {showKey === apiKey.id ? (
                            <EyeOff className="h-3 w-3" />
                          ) : (
                            <Eye className="h-3 w-3" />
                          )}
                        </Button>
                        <Button variant="ghost" size="icon" className="h-6 w-6">
                          <Copy className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {apiKey.createdAt}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {apiKey.lastUsed}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {apiKey.permissions.map((perm) => (
                          <Badge
                            key={perm}
                            variant="outline"
                            className={
                              perm === "admin"
                                ? "bg-[#ef4444]/20 text-[#ef4444] border-[#ef4444]/30"
                                : perm === "write"
                                ? "bg-[#eab308]/20 text-[#eab308] border-[#eab308]/30"
                                : "bg-[#2563eb]/20 text-[#2563eb] border-[#2563eb]/30"
                            }
                          >
                            {perm}
                          </Badge>
                        ))}
                      </div>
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
      </div>
    </div>
  )
}
