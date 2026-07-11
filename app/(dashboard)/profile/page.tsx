"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input, Label } from "@/components/form"
import { StatusBadge } from "@/components/status-badge"
import { useAuth } from "@/lib/auth"

export default function ProfilePage() {
  const router = useRouter()
  const { user, updateUser, logout } = useAuth()

  const [name, setName] = useState(user?.name ?? "")
  const [email, setEmail] = useState(user?.email ?? "")
  const [phone, setPhone] = useState(user?.phone ?? "")
  const [organization, setOrganization] = useState(user?.organization ?? "")
  const [saved, setSaved] = useState(false)

  if (!user) return null

  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    // TODO: Persist to Firebase Auth profile / Firestore
    updateUser({ name, email, phone, organization })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  function handleLogout() {
    // TODO: Call Firebase Auth signOut() here
    logout()
    router.push("/login")
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Profile</h1>
        <p className="text-sm text-muted-foreground">Manage your account information.</p>
      </div>

      {/* Identity card */}
      <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-6">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-xl font-semibold text-primary-foreground">
          {initials}
        </span>
        <div>
          <p className="text-lg font-semibold text-card-foreground">{name}</p>
          <p className="text-sm text-muted-foreground">{email}</p>
          <div className="mt-2">
            <StatusBadge value={user.role} />
          </div>
        </div>
      </div>

      {/* Info form */}
      <div className="rounded-2xl border border-border bg-card p-6">
        <h2 className="font-semibold text-card-foreground">Account information</h2>
        <form className="mt-5 grid gap-4 sm:grid-cols-2" onSubmit={handleSave}>
          <div>
            <Label htmlFor="name">Full name</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1 (555) 000-0000" />
          </div>
          <div>
            <Label htmlFor="org">Organization</Label>
            <Input id="org" value={organization} onChange={(e) => setOrganization(e.target.value)} />
          </div>
          <div className="flex items-center gap-3 sm:col-span-2">
            <Button type="submit" className="h-10">
              Save changes
            </Button>
            {saved && <span className="text-sm font-medium text-primary">Saved</span>}
          </div>
        </form>
      </div>

      {/* Logout */}
      <div className="flex items-center justify-between rounded-2xl border border-border bg-card p-6">
        <div>
          <p className="font-medium text-card-foreground">Sign out</p>
          <p className="text-sm text-muted-foreground">End your session on this device.</p>
        </div>
        <Button variant="destructive" className="h-10 gap-1.5" onClick={handleLogout}>
          <LogOut className="h-4 w-4" /> Logout
        </Button>
      </div>
    </div>
  )
}
