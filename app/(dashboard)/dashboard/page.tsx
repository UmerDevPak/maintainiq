import Link from "next/link"
import { Boxes, AlertTriangle, Wrench, CheckCircle2, Plus, ScanLine, ClipboardList } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { StatusBadge } from "@/components/status-badge"
import { summary, assets, issues } from "@/lib/data"

const cards = [
  { label: "Total Assets", value: summary.totalAssets, icon: Boxes, tint: "bg-blue-100 text-blue-700" },
  { label: "Active Issues", value: summary.activeIssues, icon: AlertTriangle, tint: "bg-red-100 text-red-700" },
  { label: "Under Maintenance", value: summary.underMaintenance, icon: Wrench, tint: "bg-amber-100 text-amber-700" },
  { label: "Resolved", value: summary.resolved, icon: CheckCircle2, tint: "bg-green-100 text-green-700" },
]

const quickActions = [
  { label: "Add Asset", href: "/assets", icon: Plus },
  { label: "Report Issue", href: "/issues", icon: AlertTriangle },
  { label: "Log Maintenance", href: "/maintenance", icon: Wrench },
  { label: "Scan QR", href: "/assets", icon: ScanLine },
]

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground">An overview of your assets and maintenance activity.</p>
        </div>
        <Link href="/assets" className={buttonVariants({ className: "h-9 gap-1.5" })}>
          <Plus className="h-4 w-4" /> Add Asset
        </Link>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => {
          const Icon = c.icon
          return (
            <div key={c.label} className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center justify-between">
                <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${c.tint}`}>
                  <Icon className="h-5 w-5" />
                </span>
              </div>
              <p className="mt-4 text-3xl font-bold text-card-foreground">{c.value}</p>
              <p className="text-sm text-muted-foreground">{c.label}</p>
            </div>
          )
        })}
      </div>

      {/* Quick actions */}
      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="mb-4 flex items-center gap-2">
          <ClipboardList className="h-4 w-4 text-muted-foreground" />
          <h2 className="font-semibold text-card-foreground">Quick Actions</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((a) => {
            const Icon = a.icon
            return (
              <Link
                key={a.label}
                href={a.href}
                className="flex items-center gap-3 rounded-xl border border-border bg-background p-4 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Icon className="h-4 w-4" />
                </span>
                {a.label}
              </Link>
            )
          })}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent assets */}
        <div className="rounded-2xl border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border p-5">
            <h2 className="font-semibold text-card-foreground">Recent Assets</h2>
            <Link href="/assets" className="text-sm font-medium text-primary hover:underline">
              View all
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase text-muted-foreground">
                  <th className="px-5 py-3 font-medium">Asset</th>
                  <th className="px-5 py-3 font-medium">Location</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {assets.slice(0, 5).map((a) => (
                  <tr key={a.id} className="border-b border-border last:border-0">
                    <td className="px-5 py-3">
                      <p className="font-medium text-foreground">{a.name}</p>
                      <p className="text-xs text-muted-foreground">{a.code}</p>
                    </td>
                    <td className="px-5 py-3 text-muted-foreground">{a.location}</td>
                    <td className="px-5 py-3"><StatusBadge value={a.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent issues */}
        <div className="rounded-2xl border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border p-5">
            <h2 className="font-semibold text-card-foreground">Recent Issues</h2>
            <Link href="/issues" className="text-sm font-medium text-primary hover:underline">
              View all
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase text-muted-foreground">
                  <th className="px-5 py-3 font-medium">Issue</th>
                  <th className="px-5 py-3 font-medium">Priority</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {issues.map((i) => (
                  <tr key={i.id} className="border-b border-border last:border-0">
                    <td className="px-5 py-3">
                      <p className="font-medium text-foreground">{i.id}</p>
                      <p className="text-xs text-muted-foreground">{i.asset}</p>
                    </td>
                    <td className="px-5 py-3"><StatusBadge value={i.priority} /></td>
                    <td className="px-5 py-3"><StatusBadge value={i.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
