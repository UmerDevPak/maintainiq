"use client"

import { useMemo, useState } from "react"
import { Plus, Search, X, QrCode } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input, Label, Select } from "@/components/form"
import { StatusBadge } from "@/components/status-badge"
import { assets as seedAssets, type Asset, type AssetStatus } from "@/lib/data"
import { useAuth } from "@/lib/auth"

const STATUSES: AssetStatus[] = ["Operational", "Under Maintenance", "Issue", "Retired"]

export default function AssetsPage() {
  const { user } = useAuth()
  const canManage = user?.role === "Admin" || user?.role === "Technician"

  const [items, setItems] = useState<Asset[]>(seedAssets)
  const [query, setQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("All")
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: "", code: "", category: "", location: "", status: "Operational" as AssetStatus })

  const filtered = useMemo(() => {
    return items.filter((a) => {
      const matchesQuery =
        !query ||
        a.name.toLowerCase().includes(query.toLowerCase()) ||
        a.code.toLowerCase().includes(query.toLowerCase()) ||
        a.location.toLowerCase().includes(query.toLowerCase())
      const matchesStatus = statusFilter === "All" || a.status === statusFilter
      return matchesQuery && matchesStatus
    })
  }, [items, query, statusFilter])

  function addAsset(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name || !form.code) return
    // TODO: Persist new asset to Firestore
    setItems((prev) => [
      {
        id: `${Date.now()}`,
        name: form.name,
        code: form.code,
        category: form.category || "General",
        location: form.location || "Unassigned",
        status: form.status,
        lastService: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ])
    setForm({ name: "", code: "", category: "", location: "", status: "Operational" })
    setShowForm(false)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Assets</h1>
          <p className="text-sm text-muted-foreground">Track equipment and their maintenance status.</p>
        </div>
        {canManage && (
          <Button className="h-9 gap-1.5" onClick={() => setShowForm((v) => !v)}>
            {showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {showForm ? "Cancel" : "Add Asset"}
          </Button>
        )}
      </div>

      {/* Add form */}
      {showForm && canManage && (
        <form onSubmit={addAsset} className="grid gap-4 rounded-2xl border border-border bg-card p-5 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Label htmlFor="a-name">Asset name</Label>
            <Input id="a-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="HVAC Unit B" />
          </div>
          <div>
            <Label htmlFor="a-code">Asset code</Label>
            <Input id="a-code" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="HVAC-002" />
          </div>
          <div>
            <Label htmlFor="a-cat">Category</Label>
            <Input id="a-cat" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="HVAC" />
          </div>
          <div>
            <Label htmlFor="a-loc">Location</Label>
            <Input id="a-loc" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Building A · Roof" />
          </div>
          <div>
            <Label htmlFor="a-status">Status</Label>
            <Select id="a-status" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as AssetStatus })}>
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </Select>
          </div>
          <div className="flex items-end">
            <Button type="submit" className="h-10 w-full">
              Save asset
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
            placeholder="Search by name, code, or location"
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
                <th className="px-5 py-3 font-medium">Asset</th>
                <th className="px-5 py-3 font-medium">Category</th>
                <th className="px-5 py-3 font-medium">Location</th>
                <th className="px-5 py-3 font-medium">Last service</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">QR</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((a) => (
                <tr key={a.id} className="border-b border-border last:border-0">
                  <td className="px-5 py-3">
                    <p className="font-medium text-foreground">{a.name}</p>
                    <p className="text-xs text-muted-foreground">{a.code}</p>
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">{a.category}</td>
                  <td className="px-5 py-3 text-muted-foreground">{a.location}</td>
                  <td className="px-5 py-3 text-muted-foreground">{a.lastService}</td>
                  <td className="px-5 py-3">
                    <StatusBadge value={a.status} />
                  </td>
                  <td className="px-5 py-3 text-right">
                    <span className="inline-flex text-muted-foreground" title={`QR for ${a.code}`}>
                      <QrCode className="h-4 w-4" />
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-sm text-muted-foreground">
                    No assets match your search.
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
