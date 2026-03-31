"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import {
  LayoutDashboard,
  ClipboardList,
  Sparkles,
  Settings,
  User,
  LogOut,
  Sun,
  ShieldCheck,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const navItems = [
  {
    title: "Overview",
    href: "/organizer",
    icon: LayoutDashboard,
  },
  {
    title: "Tasks",
    href: "/organizer/tasks",
    icon: ClipboardList,
  },
  {
    title: "AI Interviewer",
    href: "/tasks/create",
    icon: Sparkles,
  },
  {
    title: "Volunteers",
    href: "/volunteer",
    icon: User,
  },
  {
    title: "Verifications",
    href: "/verifications",
    icon: ShieldCheck,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
]

import { useRouter } from "next/navigation"
import { useStore } from "@/lib/store/useStore"

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const logout = useStore(state => state.logout)

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  return (
    <aside className="w-64 fixed inset-y-0 left-0 z-50 flex flex-col border-r bg-background/50 backdrop-blur-xl">
      <div className="h-16 flex items-center px-6 border-b">
        <Link href="/" className="flex items-center gap-2 text-primary">
          <div className="bg-primary/20 p-2 rounded-xl">
            <Sun className="h-5 w-5 text-orange-500" />
          </div>
          <span className="font-semibold text-lg tracking-tight">Sun Proactive</span>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 px-2">
          Menu
        </div>
        {navItems.map((item) => {
          // Precise active logic to avoid /organizer matching /organizer/tasks
          const isActive = 
            item.href === "/organizer" ? pathname === "/organizer" :
            pathname === item.href || pathname.startsWith(item.href + "/")
            
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:text-foreground",
                isActive ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="active-nav"
                  className="absolute inset-0 bg-primary/10 rounded-lg border border-primary/20"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <item.icon className="h-5 w-5 z-10" />
              <span className="z-10">{item.title}</span>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t mt-auto">
        <Button onClick={handleLogout} variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground">
          <LogOut className="h-5 w-5" />
          Logout
        </Button>
      </div>
    </aside>
  )
}
