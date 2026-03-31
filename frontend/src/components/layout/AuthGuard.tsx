"use client"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { useStore } from "@/lib/store/useStore"
import { Loader2 } from "lucide-react"

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const user = useStore(state => state.user)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isMounted) return

    if (!user) {
      router.push("/login")
      return
    }

    // Role-based route protection
    if (user.role === "volunteer") {
      if (pathname.startsWith("/organizer") || pathname.startsWith("/tasks/create")) {
        router.push("/volunteer")
      }
    } else if (user.role === "organizer") {
      if (pathname.startsWith("/volunteer")) {
        router.push("/organizer")
      }
    }
  }, [user, pathname, router, isMounted])

  if (!isMounted || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 text-orange-500 animate-spin" />
      </div>
    )
  }

  return <>{children}</>
}
