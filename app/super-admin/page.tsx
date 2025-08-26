"use client"

import { SupAdmDashboard } from "@/components/super-admin/dashboard"

export default function SupAdmPage() {
  // Auth is handled globally by app/super-admin/layout.tsx
  return (
    <main className="min-h-screen">
      <SupAdmDashboard />
    </main>
  )
}
