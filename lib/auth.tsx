"use client"

// Lightweight client-side session for the MaintainIQ prototype.
// TODO: Replace this with Firebase Authentication (onAuthStateChanged, etc.).

import { createContext, useContext, useEffect, useState, useCallback } from "react"
import type { Role } from "@/lib/data"

export type SessionUser = {
  name: string
  email: string
  role: Role
  phone?: string
  organization?: string
}

type AuthContextValue = {
  user: SessionUser | null
  ready: boolean
  login: (email: string, role: Role) => void
  signup: (name: string, email: string, role: Role) => void
  logout: () => void
  updateUser: (patch: Partial<SessionUser>) => void
}

const STORAGE_KEY = "maintainiq_session"

const AuthContext = createContext<AuthContextValue | null>(null)

function nameFromEmail(email: string) {
  const local = email.split("@")[0] || "User"
  return local
    .split(/[._-]+/)
    .filter(Boolean)
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(" ")
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setUser(JSON.parse(raw))
    } catch {
      // ignore
    }
    setReady(true)
  }, [])

  const persist = useCallback((next: SessionUser | null) => {
    setUser(next)
    try {
      if (next) localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      else localStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore
    }
  }, [])

  const login = useCallback(
    (email: string, role: Role) => {
      persist({
        name: nameFromEmail(email),
        email,
        role,
        organization: "MaintainIQ Facilities",
      })
    },
    [persist],
  )

  const signup = useCallback(
    (name: string, email: string, role: Role) => {
      persist({ name, email, role, organization: "MaintainIQ Facilities" })
    },
    [persist],
  )

  const logout = useCallback(() => persist(null), [persist])

  const updateUser = useCallback(
    (patch: Partial<SessionUser>) => {
      setUser((prev) => {
        if (!prev) return prev
        const next = { ...prev, ...patch }
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
        } catch {
          // ignore
        }
        return next
      })
    },
    [],
  )

  return (
    <AuthContext.Provider value={{ user, ready, login, signup, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
