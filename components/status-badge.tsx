import { cn } from "@/lib/utils"

const styles: Record<string, string> = {
  // asset status
  Operational: "bg-green-100 text-green-700",
  "Under Maintenance": "bg-amber-100 text-amber-700",
  Issue: "bg-red-100 text-red-700",
  Retired: "bg-muted text-muted-foreground",
  // issue status
  Open: "bg-red-100 text-red-700",
  "In Progress": "bg-amber-100 text-amber-700",
  Resolved: "bg-green-100 text-green-700",
  // priority
  Low: "bg-muted text-muted-foreground",
  Medium: "bg-blue-100 text-blue-700",
  High: "bg-orange-100 text-orange-700",
  Critical: "bg-red-100 text-red-700",
  // user status
  Active: "bg-green-100 text-green-700",
  Invited: "bg-blue-100 text-blue-700",
  Suspended: "bg-red-100 text-red-700",
}

export function StatusBadge({ value }: { value: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        styles[value] ?? "bg-muted text-muted-foreground",
      )}
    >
      {value}
    </span>
  )
}
