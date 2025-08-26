"use client"

import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"

export type Role = "admin" | "super_admin"

export type AuthUser = {
  username: string
  role: Role
  token: string
}

const MOCK_USERS: Array<{ username: string; password: string; role: Role }> = [
  { username: "admin@zmooth.local", password: "admin123", role: "admin" },
  { username: "root@zmooth.local", password: "super123", role: "super_admin" },
]

type AuthState = {
  user: AuthUser | null
  hydrated: boolean
  setHydrated: (v: boolean) => void
  login: (input: { username: string; password: string; role: Role }) => Promise<void>
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      hydrated: false,
      setHydrated: (v) => set({ hydrated: v }),
      login: async ({ username, password, role }) => {
        // Validate against mock users
        const match = MOCK_USERS.find((u) => u.username === username && u.password === password && u.role === role)
        if (!match) {
          throw new Error("Invalid credentials")
        }
        const token = `mock-${role}-${Date.now()}`
        set({ user: { username: match.username, role: match.role, token } })
      },
      logout: () => set({ user: null }),
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true)
      },
    },
  ),
)
