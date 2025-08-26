"use client"

import type { ReactNode } from "react"
import { ProtectedRoute } from "@/components/auth/protected-route"

export default function SupAdmLayout({ children }: { children: ReactNode }) {
  // Strictly gate to super_admins only, as requested
  return <ProtectedRoute allowedRoles={["super_admin"]}>{children}</ProtectedRoute>
}
