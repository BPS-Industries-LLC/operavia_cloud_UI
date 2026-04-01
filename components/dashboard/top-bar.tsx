"use client"

import { Bell, Search, Sparkles, RefreshCw, Download, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

interface TopBarProps {
  title: string
  subtitle?: string
  showDateFilter?: boolean
  showRefresh?: boolean
  showExport?: boolean
}

export function TopBar({
  title,
  subtitle,
  showDateFilter = true,
  showRefresh = true,
  showExport = true,
}: TopBarProps) {
  const currentDate = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-border bg-card">
      {/* Left side - Workspace selector and breadcrumb */}
      <div className="flex items-center gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="gap-2 bg-[#22c55e]/10 border-[#22c55e]/30 text-[#22c55e] hover:bg-[#22c55e]/20">
              <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
              Production
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuLabel>Environment</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <span className="h-2 w-2 rounded-full bg-[#22c55e] mr-2" />
              Production
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span className="h-2 w-2 rounded-full bg-[#eab308] mr-2" />
              Staging
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span className="h-2 w-2 rounded-full bg-[#2563eb] mr-2" />
              Development
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <span className="text-muted-foreground">/</span>

        <div>
          <h1 className="text-xl font-semibold text-foreground">{title}</h1>
          {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
        </div>
      </div>

      {/* Right side - Actions */}
      <div className="flex items-center gap-3">
        {/* AI Assistant */}
        <Button variant="outline" className="gap-2 bg-[#14b8a6]/10 border-[#14b8a6]/30 text-[#14b8a6] hover:bg-[#14b8a6]/20">
          <Sparkles className="h-4 w-4" />
          AI Assistant
        </Button>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search..."
            className="w-48 pl-9 bg-secondary border-border"
          />
        </div>

        {/* Date filter */}
        {showDateFilter && (
          <Button variant="outline" className="gap-2">
            <Calendar className="h-4 w-4" />
            {currentDate}
          </Button>
        )}

        {/* Refresh */}
        {showRefresh && (
          <Button variant="outline" size="icon">
            <RefreshCw className="h-4 w-4" />
          </Button>
        )}

        {/* Export */}
        {showExport && (
          <Button className="gap-2 bg-[#2563eb] hover:bg-[#2563eb]/80 text-white">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
        )}

        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-4 w-4" />
          <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center text-[10px] bg-[#ef4444]">
            3
          </Badge>
        </Button>

        {/* User menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-8 w-8 rounded-full">
              <Avatar className="h-8 w-8 border-2 border-[#2563eb]/50">
                <AvatarFallback className="bg-[#2563eb]/20 text-[#2563eb] text-sm">
                  JD
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Team</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive">Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
