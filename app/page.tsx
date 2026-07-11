import Link from "next/link"
import { QrCode, Boxes, AlertTriangle, Wrench, ScanLine, History, ShieldCheck } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"

const features = [
  { icon: Boxes, title: "Asset Registry", desc: "Keep every asset, its code, location, and service history in one place." },
  { icon: AlertTriangle, title: "Issue Tracking", desc: "Report and triage issues by priority and assign them to technicians." },
  { icon: Wrench, title: "Maintenance Logs", desc: "Schedule and record maintenance so nothing slips through the cracks." },
  { icon: ShieldCheck, title: "Roles & Access", desc: "Give admins, managers, and technicians the right level of access." },
]

const steps = [
  { icon: ScanLine, title: "Scan the QR", desc: "Every asset gets a QR code linking to its public page." },
  { icon: AlertTriangle, title: "Report an issue", desc: "Anyone can flag a problem in seconds, no login needed." },
  { icon: History, title: "Track the history", desc: "Follow the full issue and maintenance timeline for each asset." },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <QrCode className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold text-foreground">MaintainIQ</span>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/login" className={buttonVariants({ variant: "ghost", className: "h-9" })}>
            Login
          </Link>
          <Link href="/signup" className={buttonVariants({ className: "h-9" })}>
            Get started
          </Link>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-4 py-20 text-center">
          <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
            QR Maintenance & Asset History Platform
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Maintenance and asset history, one scan away
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            MaintainIQ helps facility teams track assets, report issues, and manage maintenance
            with simple QR codes on every asset.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Link href="/signup" className={buttonVariants({ className: "h-11 px-6" })}>
              Get started free
            </Link>
            <Link href="/login" className={buttonVariants({ variant: "outline", className: "h-11 px-6" })}>
              Login
            </Link>
          </div>
        </section>

        {/* Features */}
        <section className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-2xl font-bold text-foreground">Everything you need to stay on top of maintenance</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => {
              const Icon = f.icon
              return (
                <div key={f.title} className="rounded-2xl border border-border bg-card p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-semibold text-card-foreground">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* How it works */}
        <section className="bg-muted/40 py-16">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-center text-2xl font-bold text-foreground">How it works</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {steps.map((s, i) => {
                const Icon = s.icon
                return (
                  <div key={s.title} className="rounded-2xl border border-border bg-card p-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                        {i + 1}
                      </span>
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="mt-4 font-semibold text-card-foreground">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-6xl px-4 py-20 text-center">
          <div className="rounded-3xl border border-border bg-card p-12">
            <h2 className="text-balance text-3xl font-bold text-card-foreground">Ready to simplify your maintenance?</h2>
            <p className="mx-auto mt-3 max-w-md text-muted-foreground">
              Set up your asset registry and start tracking issues today.
            </p>
            <Link href="/signup" className={buttonVariants({ className: "mt-6 h-11 px-6" })}>
              Create your account
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} MaintainIQ. All rights reserved.
      </footer>
    </div>
  )
}
