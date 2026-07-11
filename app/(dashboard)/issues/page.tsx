"use client"

import { useMemo, useState } from "react"
import { Plus, Search, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input, Label, Select, Textarea } from "@/components/form"
import { StatusBadge } from "@/components/status-badge"
import { issues as seedIssues, assets, type Issue, type Priority, type IssueStatus } from "@/lib/data"
import { useAuth } from "@/lib/auth"

const PRIORITIES: Priority[] = ["Low", "Medium", "High", "Critical"]
const ISSUE_STATUSES: IssueStatus[] = ["Open", "In Progress", "Resolved"]

export default function IssuesPage() {
  const { user } = useAuth()
  const canUpdateStatus = user?.role === "Admin" || user?.role === "Technician"

  const [items, setItems] = useState<Issue[]>(seedIssues)
  const [query, setQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("All")
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ asset: assets[0]?.name ?? "", priority: "Medium" as Priority, description: "" })

  const filtered = useMemo(() => {
    return items.filter((i) => {
      const matchesQuery =
        !query ||
        i.id.toLowerCase().includes(query.toLowerCase()) ||
        i.asset.toLowerCase().includes(query.toLowerCase())
      const matchesStatus = statusFilter === "All" || i.status === statusFilter
      return matchesQuery && matchesStatus
    })
  }, [items, query, statusFilter])

  function reportIssue(e: React.FormEvent) {
    e.preventDefault()
    if (!form.asset) return
    // TODO: Persist new issue to Firestore
    const num = 1043 + items.length
    setItems((prev) => [
      { id: `ISS-${num}`, asset: form.asset, priority: form.priority, status: "Open", technician: "Unassigned" },
      ...prev,
    ])
    setForm({ asset: assets[0]?.name ?? "", priority: "Medium", description: "" })
    setShowForm(false)
  }

  function changeStatus(id: string, status: IssueStatus) {
    // TODO: Persist status change to Firestore
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)))
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Issues</h1>
          <p className="text-sm text-muted-foreground">Report and track maintenance issues.</p>
        </div>
        <Button className="h-9 gap-1.5" onClick={() => setShowForm((v) => !v)}>
          {showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {showForm ? "Cancel" : "Report Issue"}
        </Button>
      </div>

      {/* Report form */}
      {showForm && (
        <form onSubmit={reportIssue} className="grid gap-4 rounded-2xl border border-border bg-card p-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="i-asset">Asset</Label>
            <Select id="i-asset" value={form.asset} onChange={(e) => setForm({ ...form, asset: e.target.value })}>
              {assets.map((a) => (
                <option key={a.id} value={a.name}>
                  {a.name}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="i-priority">Priority</Label>
            <Select id="i-priority" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value as Priority })}>
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </Select>
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="i-desc">Description</Label>
            <Textarea id="i-desc" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Describe the problem…" />
          </div>
          <div>
            <Button type="submit" className="h-10">
              Submit issue
            </Button>
          </div>
        </form>
      )}

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-56">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Search by issue ID or asset"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Select className="w-48" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All statuses</option>
          {ISSUE_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </Select>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs uppercase text-muted-foreground">
                <th className="px-5 py-3 font-medium">Issue</th>
                <th className="px-5 py-3 font-medium">Asset</th>
                <th className="px-5 py-3 font-medium">Priority</th>
                <th className="px-5 py-3 font-medium">Technician</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((i) => (
                <tr key={i.id} className="border-b border-border last:border-0">
                  <td className="px-5 py-3 font-medium text-foreground">{i.id}</td>
                  <td className="px-5 py-3 text-muted-foreground">{i.asset}</td>
                  <td className="px-5 py-3">
                    <StatusBadge value={i.priority} />
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">{i.technician}</td>
                  <td className="px-5 py-3">
                    {canUpdateStatus ? (
                      <Select
                        value={i.status}
                        onChange={(e) => changeStatus(i.id, e.target.value as IssueStatus)}
                        className="h-8 w-36"
                      >
                        {ISSUE_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </Select>
                    ) : (
                      <StatusBadge value={i.status} />
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-sm text-muted-foreground">
                    No issues match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
