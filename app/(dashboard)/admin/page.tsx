import { UserPlus, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/status-badge"
import { users, roles } from "@/lib/data"

export default function AdminPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Users &amp; Roles</h1>
          <p className="text-sm text-muted-foreground">Manage team members and their access levels.</p>
        </div>
        {/* TODO: Open invite dialog and create user via Firebase */}
        <Button className="h-9 gap-1.5">
          <UserPlus className="h-4 w-4" /> Invite User
        </Button>
      </div>

      {/* Roles overview */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {roles.map((r) => (
          <div key={r.role} className="rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <StatusBadge value={r.role === "Admin" ? "Active" : "Invited"} />
              <span className="text-xs text-muted-foreground">{r.members} member{r.members > 1 ? "s" : ""}</span>
            </div>
            <h3 className="mt-3 font-semibold text-card-foreground">{r.role}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{r.description}</p>
            <ul className="mt-3 flex flex-col gap-1">
              {r.permissions.map((p) => (
                <li key={p} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Check className="h-3.5 w-3.5 text-primary" /> {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Users table */}
      <div className="rounded-2xl border border-border bg-card">
        <div className="border-b border-border p-5">
          <h2 className="font-semibold text-card-foreground">Team Members</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs uppercase text-muted-foreground">
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Email</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b border-border last:border-0">
                  <td className="px-5 py-3 font-medium text-foreground">{u.name}</td>
                  <td className="px-5 py-3 text-muted-foreground">{u.email}</td>
                  <td className="px-5 py-3">
                    {/* TODO: Persist role change to Firestore */}
                    <select
                      defaultValue={u.role}
                      className="h-8 rounded-lg border border-input bg-background px-2 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
                    >
                      {roles.map((r) => (
                        <option key={r.role} value={r.role}>{r.role}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-5 py-3"><StatusBadge value={u.status} /></td>
                  <td className="px-5 py-3 text-right">
                    <Button variant="ghost" size="sm">Edit</Button>
                    <Button variant="destructive" size="sm">Remove</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
