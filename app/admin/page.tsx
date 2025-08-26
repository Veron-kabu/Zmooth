"use client"

import { AdminDashboard } from "@/components/admin/dashboard"

export default function AdminPage() {
  // Auth iko handled globally by app/admin/layout.tsx
  return (
    <main className="min-h-screen">
      <AdminDashboard />
    </main>
  )
}
