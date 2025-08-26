"use client"

import type { ReactNode } from "react"
import { ProtectedRoute } from "@/components/auth/protected-route"

export default function AdminLayout({ children }: { children: ReactNode }) {
  // Strictly gate to admins only, as requested
  return <ProtectedRoute allowedRoles={["admin"]}>{children}</ProtectedRoute>
}
