// Static placeholder data for MaintainIQ.
// TODO: Replace all exports below with Firebase Firestore queries later.

export type AssetStatus = "Operational" | "Under Maintenance" | "Issue" | "Retired"
export type Priority = "Low" | "Medium" | "High" | "Critical"
export type IssueStatus = "Open" | "In Progress" | "Resolved"
export type Role = "Admin" | "Technician" | "User"

export type Asset = {
  id: string
  name: string
  code: string
  category: string
  location: string
  status: AssetStatus
  lastService: string
}

export type Issue = {
  id: string
  asset: string
  priority: Priority
  status: IssueStatus
  technician: string
}

export type User = {
  id: string
  name: string
  email: string
  role: Role
  status: "Active" | "Invited" | "Suspended"
}

export const summary = {
  totalAssets: 128,
  activeIssues: 14,
  underMaintenance: 6,
  resolved: 92,
}

export const assets: Asset[] = [
  { id: "1", name: "HVAC Unit A", code: "HVAC-001", category: "HVAC", location: "Building A · Roof", status: "Operational", lastService: "2026-05-12" },
  { id: "2", name: "Elevator 2", code: "ELV-002", category: "Elevator", location: "Building A · Core", status: "Under Maintenance", lastService: "2026-06-01" },
  { id: "3", name: "Generator 1", code: "GEN-001", category: "Power", location: "Basement", status: "Issue", lastService: "2026-04-20" },
  { id: "4", name: "Water Pump 3", code: "PMP-003", category: "Plumbing", location: "Utility Room", status: "Operational", lastService: "2026-05-28" },
  { id: "5", name: "Fire Panel", code: "FIRE-001", category: "Safety", location: "Lobby", status: "Operational", lastService: "2026-03-15" },
]

export const issues: Issue[] = [
  { id: "ISS-1042", asset: "Generator 1", priority: "Critical", status: "Open", technician: "Sara Khan" },
  { id: "ISS-1041", asset: "Elevator 2", priority: "High", status: "In Progress", technician: "James Lee" },
  { id: "ISS-1039", asset: "HVAC Unit A", priority: "Medium", status: "Resolved", technician: "Mia Torres" },
  { id: "ISS-1038", asset: "Water Pump 3", priority: "Low", status: "Open", technician: "Unassigned" },
]

export const users: User[] = [
  { id: "u1", name: "Alex Morgan", email: "alex@maintainiq.app", role: "Admin", status: "Active" },
  { id: "u2", name: "Sara Khan", email: "sara@maintainiq.app", role: "Technician", status: "Active" },
  { id: "u3", name: "James Lee", email: "james@maintainiq.app", role: "Technician", status: "Active" },
  { id: "u4", name: "Mia Torres", email: "mia@maintainiq.app", role: "Technician", status: "Invited" },
  { id: "u5", name: "Chris Doe", email: "chris@maintainiq.app", role: "User", status: "Suspended" },
]

export type MaintenanceRecord = {
  id: string
  asset: string
  type: "Preventive" | "Corrective" | "Inspection"
  technician: string
  scheduled: string
  status: "Scheduled" | "In Progress" | "Completed"
}

export const maintenance: MaintenanceRecord[] = [
  { id: "MNT-2051", asset: "HVAC Unit A", type: "Preventive", technician: "Mia Torres", scheduled: "2026-07-18", status: "Scheduled" },
  { id: "MNT-2050", asset: "Elevator 2", type: "Corrective", technician: "James Lee", scheduled: "2026-07-14", status: "In Progress" },
  { id: "MNT-2049", asset: "Generator 1", type: "Inspection", technician: "Sara Khan", scheduled: "2026-07-10", status: "Scheduled" },
  { id: "MNT-2048", asset: "Water Pump 3", type: "Preventive", technician: "Mia Torres", scheduled: "2026-06-28", status: "Completed" },
  { id: "MNT-2047", asset: "Fire Panel", type: "Inspection", technician: "James Lee", scheduled: "2026-06-15", status: "Completed" },
]

export const roles: { role: Role; description: string; permissions: string[] }[] = [
  { role: "Admin", description: "Full access to all settings, users, and data.", permissions: ["Manage users", "Manage roles", "Manage assets", "View reports"] },
  { role: "Technician", description: "Handle assigned issues and log maintenance.", permissions: ["Update issues", "Log maintenance", "View assets"] },
  { role: "User", description: "Report issues and view assets they own.", permissions: ["Report issues", "View assets"] },
]
