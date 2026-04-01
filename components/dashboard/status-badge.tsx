"use client"

import { cn } from "@/lib/utils"
import { CheckCircle, XCircle, Loader2, Clock, AlertCircle } from "lucide-react"

type Status = "success" | "failed" | "running" | "pending" | "warning"

interface StatusBadgeProps {
  status: Status
  label?: string
  showIcon?: boolean
}

const statusConfig: Record<
  Status,
  { label: string; className: string; icon: typeof CheckCircle }
> = {
  success: {
    label: "Success",
    className: "bg-[#22c55e]/20 text-[#22c55e] border-[#22c55e]/30",
    icon: CheckCircle,
  },
  failed: {
    label: "Failed",
    className: "bg-[#ef4444]/20 text-[#ef4444] border-[#ef4444]/30",
    icon: XCircle,
  },
  running: {
    label: "Running",
    className: "bg-[#2563eb]/20 text-[#2563eb] border-[#2563eb]/30",
    icon: Loader2,
  },
  pending: {
    label: "Pending",
    className: "bg-[#eab308]/20 text-[#eab308] border-[#eab308]/30",
    icon: Clock,
  },
  warning: {
    label: "Warning",
    className: "bg-[#f97316]/20 text-[#f97316] border-[#f97316]/30",
    icon: AlertCircle,
  },
}

export function StatusBadge({ status, label, showIcon = true }: StatusBadgeProps) {
  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full border",
        config.className
      )}
    >
      {showIcon && (
        <Icon
          className={cn(
            "h-3 w-3",
            status === "running" && "animate-spin"
          )}
        />
      )}
      {label || config.label}
    </span>
  )
}
