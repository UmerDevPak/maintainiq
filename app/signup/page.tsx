"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { QrCode } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input, Label, Select } from "@/components/form"
import { GoogleButton } from "@/components/google-button"
import { useAuth } from "@/lib/auth"
import type { Role } from "@/lib/data"

const ROLES: Role[] = ["Admin", "Technician", "User"]

export default function SignupPage() {
  const router = useRouter()
  const { signup } = useAuth()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState<Role>("User")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // TODO: Replace with Firebase Authentication (createUserWithEmailAndPassword)
    if (!name || !email) return
    signup(name, email, role)
    router.push("/dashboard")
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/30 px-4 py-10">
      <div className="w-full max-w-sm">
        <Link href="/" className="mb-8 flex items-center justify-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <QrCode className="h-5 w-5" />
          </span>
          <span className="text-xl font-bold text-foreground">MaintainIQ</span>
        </Link>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h1 className="text-xl font-semibold text-card-foreground">Create your account</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Start tracking assets and maintenance in minutes.
          </p>

          <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
            <div>
              <Label htmlFor="name">Full name</Label>
              <Input
                id="name"
                type="text"
                placeholder="Alex Morgan"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="role">Account type</Label>
              <Select id="role" value={role} onChange={(e) => setRole(e.target.value as Role)}>
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </Select>
            </div>
            <Button type="submit" className="h-10 w-full">
              Create account
            </Button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">OR</span>
            <span className="h-px flex-1 bg-border" />
          </div>

          {/* TODO: Wire to Firebase Google Auth provider */}
          <GoogleButton
            label="Sign up with Google"
            onClick={() => {
              signup("Demo User", "demo.user@company.com", role)
              router.push("/dashboard")
            }}
          />

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-primary hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
