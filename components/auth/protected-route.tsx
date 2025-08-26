"use client"

import { useEffect, useRef } from "react"
import type { ReactNode } from "react"
import { usePathname, useRouter } from "next/navigation"
import { useAuthStore, type Role } from "@/stores/auth-store"

type ProtectedRouteProps = {
  children: ReactNode
  allowedRoles?: Role[]
  redirectTo?: string
}

export function ProtectedRoute({ children, allowedRoles, redirectTo }: ProtectedRouteProps) {
  const router = useRouter()
  const pathname = usePathname()
  const { user, hydrated } = useAuthStore()
  const redirectedRef = useRef(false)

  useEffect(() => {
    if (!hydrated) return
    if (redirectedRef.current) return

    // Unauthenticated -> send to login with "next" param
    if (!user) {
      redirectedRef.current = true
      const next = encodeURIComponent(pathname || "/")
      router.replace(redirectTo ?? `/login?next=${next}`)
      return
    }

    // Unauthorized role -> send to /unauthorized
    if (allowedRoles && !allowedRoles.includes(user.role)) {
      redirectedRef.current = true
      router.replace("/unauthorized")
      return
    }
  }, [hydrated, user, allowedRoles, router, pathname, redirectTo])

  // While hydrating or redirecting, avoid rendering children
  if (!hydrated) return null
  if (!user) return null
  if (allowedRoles && !allowedRoles.includes(user.role)) return null

  return <>{children}</>
}
