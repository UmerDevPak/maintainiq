"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { UserPlus, Check, Trash2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input, Label, Select } from "@/components/form"
import { StatusBadge } from "@/components/status-badge"
import { users as seedUsers, roles, type Role, type User } from "@/lib/data"
import { useAuth } from "@/lib/auth"

const ROLE_NAMES: Role[] = ["Admin", "Technician", "User"]

export default function AdminPage() {
  const router = useRouter()
  const { user } = useAuth()
  const [team, setTeam] = useState<User[]>(seedUsers)
  const [showInvite, setShowInvite] = useState(false)
  const [inviteName, setInviteName] = useState("")
  const [inviteEmail, setInviteEmail] = useState("")
  const [inviteRole, setInviteRole] = useState<Role>("User")

  // Only Admins may manage users & roles.
  useEffect(() => {
    if (user && user.role !== "Admin") router.replace("/dashboard")
  }, [user, router])

  const memberCounts = useMemo(() => {
    return team.reduce<Record<string, number>>((acc, u) => {
      acc[u.role] = (acc[u.role] ?? 0) + 1
      return acc
    }, {})
  }, [team])

  function changeRole(id: string, role: Role) {
    // TODO: Persist role change to Firestore
    setTeam((prev) => prev.map((u) => (u.id === id ? { ...u, role } : u)))
  }

  function removeUser(id: string) {
    // TODO: Delete user from Firebase
    setTeam((prev) => prev.filter((u) => u.id !== id))
  }

  function addUser(e: React.FormEvent) {
    e.preventDefault()
    if (!inviteName || !inviteEmail) return
    // TODO: Create + invite user via Firebase
    setTeam((prev) => [
      ...prev,
      {
        id: `u${Date.now()}`,
        name: inviteName,
        email: inviteEmail,
        role: inviteRole,
        status: "Invited",
      },
    ])
    setInviteName("")
    setInviteEmail("")
    setInviteRole("User")
    setShowInvite(false)
  }

  if (user && user.role !== "Admin") return null

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Users &amp; Roles</h1>
          <p className="text-sm text-muted-foreground">Manage team members and their access levels.</p>
        </div>
        <Button className="h-9 gap-1.5" onClick={() => setShowInvite((v) => !v)}>
          {showInvite ? <X className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
          {showInvite ? "Cancel" : "Invite User"}
        </Button>
      </div>

      {/* Invite form */}
      {showInvite && (
        <form
          onSubmit={addUser}
          className="grid gap-4 rounded-2xl border border-border bg-card p-5 sm:grid-cols-4"
        >
          <div className="sm:col-span-1">
            <Label htmlFor="i-name">Full name</Label>
            <Input id="i-name" value={inviteName} onChange={(e) => setInviteName(e.target.value)} placeholder="Jane Doe" />
          </div>
          <div className="sm:col-span-1">
            <Label htmlFor="i-email">Email</Label>
            <Input id="i-email" type="email" value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} placeholder="jane@company.com" />
          </div>
          <div className="sm:col-span-1">
            <Label htmlFor="i-role">Role</Label>
            <Select id="i-role" value={inviteRole} onChange={(e) => setInviteRole(e.target.value as Role)}>
              {ROLE_NAMES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </Select>
          </div>
          <div className="flex items-end sm:col-span-1">
            <Button type="submit" className="h-10 w-full">
              Send invite
            </Button>
          </div>
        </form>
      )}

      {/* Roles overview */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {roles.map((r) => (
          <div key={r.role} className="rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <StatusBadge value={r.role} />
              <span className="text-xs text-muted-foreground">
                {memberCounts[r.role] ?? 0} member{(memberCounts[r.role] ?? 0) === 1 ? "" : "s"}
              </span>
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
              {team.map((u) => (
                <tr key={u.id} className="border-b border-border last:border-0">
                  <td className="px-5 py-3 font-medium text-foreground">{u.name}</td>
                  <td className="px-5 py-3 text-muted-foreground">{u.email}</td>
                  <td className="px-5 py-3">
                    <Select
                      value={u.role}
                      onChange={(e) => changeRole(u.id, e.target.value as Role)}
                      className="h-8 w-36"
                    >
                      {ROLE_NAMES.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </Select>
                  </td>
                  <td className="px-5 py-3">
                    <StatusBadge value={u.status} />
                  </td>
                  <td className="px-5 py-3 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="gap-1 text-destructive hover:text-destructive"
                      onClick={() => removeUser(u.id)}
                    >
                      <Trash2 className="h-4 w-4" /> Remove
                    </Button>
                  </td>
                </tr>
              ))}
              {team.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-sm text-muted-foreground">
                    No team members yet. Invite someone to get started.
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
