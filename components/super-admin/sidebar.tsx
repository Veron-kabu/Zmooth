"use client"

import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import {
  Home,
  Users,
  LogOut,
  FileText,
  Bell,
} from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/stores/auth-store"

interface SupAdmSidebarProps {
  isOpen: boolean
}

export function SupAdmSidebar({ isOpen }: SupAdmSidebarProps) {
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({
    hotspot: false,
    pppoe: false,
    stations: false,
    transactions: false,
    reports: false,
    billing: false,
    setup: false,
    support: false,
    ums: false,
    access: false,
  })
  const router = useRouter()
  const logout = useAuthStore((s) => s.logout)

  const handleLogout = () => {
    logout()
    router.replace("/login")
  }

  const toggleMenu = (menu: string) => {
    setExpandedMenus((prev) => ({
      ...prev,
      [menu]: !prev[menu],
    }))
  }

  const menuItems = [
    { icon: Home, label: "Dashboard", href: "/super-admin" },
    { icon: Bell, label: "Notifications", href: "/super-admin/notifications" },
    { icon: Users, label: "Admin List", href: "/super-admin/admin-list" },
    { icon: FileText, label: "Activity Logs", href: "/super-admin/logs" },  
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: -280 }}
          animate={{ x: 0 }}
          exit={{ x: -280 }}
          transition={{ duration: 0.3 }}
          className="fixed left-0 top-0 bottom-0 w-64 glass border-r border-brand-green/30 z-40 shadow-lg"
        >
          {/* Logo */}
          <div className="p-4 border-b border-brand-green/30">
            <h1 className="text-xl font-bold text-brand-green neon-text">Super Admin</h1>
          </div>

          {/* Menu Items */}
          <div className="py-4 overflow-y-auto h-[calc(100vh-64px-60px)]">
            <nav className="px-2 space-y-1">
              {menuItems.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className="flex items-center px-4 py-2.5 text-white/80 rounded-md hover:bg-brand-green/10 transition-colors group"
                >
                  <item.icon className="h-5 w-5 mr-3 text-brand-green group-hover:text-brand-neongreen" />
                  <span className="group-hover:translate-x-1 transition-transform">{item.label}</span>
                </Link>
              ))}
            </nav>
          </div>

          {/* Logout Button */}
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-brand-green/30">
            <Button
              variant="ghost"
              className="w-full justify-start text-white/80 hover:text-white hover:bg-brand-green/10"
              onClick={handleLogout}
            >
              <LogOut className="h-5 w-5 mr-3 text-brand-green" />
              Logout
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
