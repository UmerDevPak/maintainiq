"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { Plus, Search, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input, Label, Select } from "@/components/form"
import { StatusBadge } from "@/components/status-badge"
import { maintenance as seedMaintenance, assets, type MaintenanceRecord } from "@/lib/data"
import { useAuth } from "@/lib/auth"

const TYPES: MaintenanceRecord["type"][] = ["Preventive", "Corrective", "Inspection"]
const STATUSES: MaintenanceRecord["status"][] = ["Scheduled", "In Progress", "Completed"]

export default function MaintenancePage() {
  const router = useRouter()
  const { user } = useAuth()

  // Maintenance is restricted to Admins and Technicians.
  useEffect(() => {
    if (user && user.role === "User") router.replace("/dashboard")
  }, [user, router])

  const [items, setItems] = useState<MaintenanceRecord[]>(seedMaintenance)
  const [query, setQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("All")
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    asset: assets[0]?.name ?? "",
    type: "Preventive" as MaintenanceRecord["type"],
    technician: "",
    scheduled: "",
  })

  const filtered = useMemo(() => {
    return items.filter((m) => {
      const matchesQuery =
        !query ||
        m.id.toLowerCase().includes(query.toLowerCase()) ||
        m.asset.toLowerCase().includes(query.toLowerCase())
      const matchesStatus = statusFilter === "All" || m.status === statusFilter
      return matchesQuery && matchesStatus
    })
  }, [items, query, statusFilter])

  function schedule(e: React.FormEvent) {
    e.preventDefault()
    if (!form.asset || !form.scheduled) return
    // TODO: Persist maintenance record to Firestore
    const num = 2052 + items.length
    setItems((prev) => [
      {
        id: `MNT-${num}`,
        asset: form.asset,
        type: form.type,
        technician: form.technician || "Unassigned",
        scheduled: form.scheduled,
        status: "Scheduled",
      },
      ...prev,
    ])
    setForm({ asset: assets[0]?.name ?? "", type: "Preventive", technician: "", scheduled: "" })
    setShowForm(false)
  }

  function changeStatus(id: string, status: MaintenanceRecord["status"]) {
    // TODO: Persist status change to Firestore
    setItems((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)))
  }

  if (user?.role === "User") return null

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Maintenance</h1>
          <p className="text-sm text-muted-foreground">Schedule and log maintenance work.</p>
        </div>
        <Button className="h-9 gap-1.5" onClick={() => setShowForm((v) => !v)}>
          {showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {showForm ? "Cancel" : "Log Maintenance"}
        </Button>
      </div>

      {/* Schedule form */}
      {showForm && (
        <form onSubmit={schedule} className="grid gap-4 rounded-2xl border border-border bg-card p-5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Label htmlFor="m-asset">Asset</Label>
            <Select id="m-asset" value={form.asset} onChange={(e) => setForm({ ...form, asset: e.target.value })}>
              {assets.map((a) => (
                <option key={a.id} value={a.name}>
                  {a.name}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="m-type">Type</Label>
            <Select id="m-type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as MaintenanceRecord["type"] })}>
              {TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="m-tech">Technician</Label>
            <Input id="m-tech" value={form.technician} onChange={(e) => setForm({ ...form, technician: e.target.value })} placeholder="Assign technician" />
          </div>
          <div>
            <Label htmlFor="m-date">Scheduled date</Label>
            <Input id="m-date" type="date" value={form.scheduled} onChange={(e) => setForm({ ...form, scheduled: e.target.value })} />
          </div>
          <div>
            <Button type="submit" className="h-10">
              Save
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
            placeholder="Search by record ID or asset"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Select className="w-48" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All statuses</option>
          {STATUSES.map((s) => (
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
                <th className="px-5 py-3 font-medium">Record</th>
                <th className="px-5 py-3 font-medium">Asset</th>
                <th className="px-5 py-3 font-medium">Type</th>
                <th className="px-5 py-3 font-medium">Technician</th>
                <th className="px-5 py-3 font-medium">Scheduled</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((m) => (
                <tr key={m.id} className="border-b border-border last:border-0">
                  <td className="px-5 py-3 font-medium text-foreground">{m.id}</td>
                  <td className="px-5 py-3 text-muted-foreground">{m.asset}</td>
                  <td className="px-5 py-3">
                    <StatusBadge value={m.type} />
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">{m.technician}</td>
                  <td className="px-5 py-3 text-muted-foreground">{m.scheduled}</td>
                  <td className="px-5 py-3">
                    <Select
                      value={m.status}
                      onChange={(e) => changeStatus(m.id, e.target.value as MaintenanceRecord["status"])}
                      className="h-8 w-36"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </Select>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-sm text-muted-foreground">
                    No maintenance records match your search.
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
