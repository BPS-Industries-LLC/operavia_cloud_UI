"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  GitBranch,
  History,
  Search,
  FileText,
  Key,
  CreditCard,
  Server,
  Settings,
  ChevronLeft,
  Layers,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const navSections = [
  {
    title: "Overview",
    items: [
      { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { name: "Workspaces", href: "/dashboard/workspaces", icon: Layers },
    ],
  },
  {
    title: "Workflows",
    items: [
      { name: "DAG Viewer", href: "/dashboard/dag-viewer", icon: GitBranch },
      { name: "Run History", href: "/dashboard/run-history", icon: History },
      { name: "Run Inspector", href: "/dashboard/run-inspector", icon: Search },
    ],
  },
  {
    title: "Observability",
    items: [
      { name: "Logs Viewer", href: "/dashboard/logs", icon: FileText },
      { name: "Cluster Health", href: "/dashboard/cluster-health", icon: Server },
    ],
  },
  {
    title: "Account",
    items: [
      { name: "API Keys", href: "/dashboard/api-keys", icon: Key },
      { name: "Billing", href: "/dashboard/billing", icon: CreditCard },
      { name: "Settings", href: "/dashboard/settings", icon: Settings },
    ],
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={cn(
        "flex flex-col h-screen bg-sidebar border-r border-sidebar-border transition-all duration-300",
        collapsed ? "w-16" : "w-56"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-4 border-b border-sidebar-border">
        <Image
          src="/operavia-logo.png"
          alt="Operavia"
          width={32}
          height={32}
          className="rounded"
        />
        {!collapsed && (
          <div>
            <span className="text-sm font-semibold text-foreground">OPERAVIA</span>
            <p className="text-xs text-muted-foreground">Cloud Platform</p>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "ml-auto h-6 w-6 text-muted-foreground hover:text-foreground",
            collapsed && "ml-0"
          )}
          onClick={() => setCollapsed(!collapsed)}
        >
          <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2">
        {navSections.map((section) => (
          <div key={section.title} className="mb-6">
            {!collapsed && (
              <h3 className="px-3 mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {section.title}
              </h3>
            )}
            <div className="space-y-1">
              {section.items.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                      isActive
                        ? "bg-[#2563eb]/20 text-[#2563eb] border-l-2 border-[#2563eb]"
                        : "text-muted-foreground hover:text-foreground hover:bg-sidebar-accent",
                      collapsed && "justify-center px-2"
                    )}
                    title={collapsed ? item.name : undefined}
                  >
                    <item.icon className={cn("h-4 w-4 shrink-0", isActive && "text-[#2563eb]")} />
                    {!collapsed && <span>{item.name}</span>}
                    {isActive && !collapsed && (
                      <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#2563eb]" />
                    )}
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom section */}
      <div className="border-t border-sidebar-border p-4">
        <Link
          href="/dashboard/settings"
          className={cn(
            "flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors",
            collapsed && "justify-center"
          )}
        >
          <Settings className="h-4 w-4" />
          {!collapsed && <span>Settings</span>}
        </Link>
      </div>
    </aside>
  )
}
