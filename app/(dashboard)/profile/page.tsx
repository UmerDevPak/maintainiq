import Link from "next/link"
import { LogOut } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input, Label } from "@/components/form"
import { StatusBadge } from "@/components/status-badge"
import { currentUser } from "@/lib/data"

export default function ProfilePage() {
  const initials = currentUser.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")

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
          <p className="text-lg font-semibold text-card-foreground">{currentUser.name}</p>
          <p className="text-sm text-muted-foreground">{currentUser.email}</p>
          <div className="mt-2">
            <StatusBadge value={currentUser.role} />
          </div>
        </div>
      </div>

      {/* Info form */}
      <div className="rounded-2xl border border-border bg-card p-6">
        <h2 className="font-semibold text-card-foreground">Account information</h2>
        {/* TODO: Load values from Firebase Auth / Firestore and save on submit */}
        <form className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="name">Full name</Label>
            <Input id="name" defaultValue={currentUser.name} />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue={currentUser.email} />
          </div>
          <div>
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" defaultValue={currentUser.phone} />
          </div>
          <div>
            <Label htmlFor="org">Organization</Label>
            <Input id="org" defaultValue={currentUser.organization} />
          </div>
          <div className="sm:col-span-2">
            <Button className="h-10">Save changes</Button>
          </div>
        </form>
      </div>

      {/* Danger / logout */}
      <div className="flex items-center justify-between rounded-2xl border border-border bg-card p-6">
        <div>
          <p className="font-medium text-card-foreground">Sign out</p>
          <p className="text-sm text-muted-foreground">End your session on this device.</p>
        </div>
        {/* TODO: Call Firebase Auth signOut() here */}
        <Link href="/login" className={buttonVariants({ variant: "destructive", className: "h-10 gap-1.5" })}>
          <LogOut className="h-4 w-4" /> Logout
        </Link>
      </div>
    </div>
  )
}
