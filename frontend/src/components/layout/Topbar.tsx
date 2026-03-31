"use client"

import { useState } from "react"
import { Bell, Search, LogOut, User as UserIcon, Settings, Calendar } from "lucide-react"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme-toggle"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useStore } from "@/lib/store/useStore"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu"

export function Topbar() {
  const router = useRouter()
  const user = useStore(state => state.user)
  const logout = useStore(state => state.logout)
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`)
    }
  }

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  return (
    <header className="fixed top-0 right-0 left-64 h-16 border-b bg-background/80 backdrop-blur-md z-40 flex items-center justify-between px-6">
      <div className="flex-1 flex max-w-sm ml-4">
        <form onSubmit={handleSearch} className="relative w-full">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tasks, volunteers..."
            className="w-full bg-muted/50 pl-9 border-none focus-visible:ring-1 focus-visible:bg-background"
          />
        </form>
      </div>

      <div className="flex items-center gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "relative text-muted-foreground hover:text-foreground")}>
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-orange-500 animate-pulse border border-background"></span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64">
             <DropdownMenuLabel>Notifications</DropdownMenuLabel>
             <DropdownMenuSeparator />
             <DropdownMenuGroup>
               <div className="p-3 text-sm text-foreground/80 flex gap-3 items-start hover:bg-muted/50 transition cursor-pointer">
                 <div className="p-1.5 rounded-full bg-blue-500/10 text-blue-500 mt-0.5">
                   <Calendar className="w-4 h-4" />
                 </div>
                 <div>
                    <p className="font-semibold text-foreground">Task Upcoming</p>
                    <p className="text-muted-foreground text-xs mt-0.5">Central Park Cleanup is tomorrow at 9 AM.</p>
                 </div>
               </div>
             </DropdownMenuGroup>
             <DropdownMenuSeparator />
             <Button variant="ghost" className="w-full text-xs text-orange-500 hover:text-orange-600 justify-center h-8">View all</Button>
          </DropdownMenuContent>
        </DropdownMenu>

        <ThemeToggle />
        <div className="h-8 w-[1px] bg-border mx-1"></div>
        
        <DropdownMenu>
          <DropdownMenuTrigger className="outline-none">
            <Avatar className="h-9 w-9 border cursor-pointer hover:ring-2 hover:ring-primary/50 transition-all select-none">
              <AvatarImage src={user?.avatar || "https://i.pravatar.cc/150?u=anon"} alt="@user" />
              <AvatarFallback>{user?.name?.charAt(0) || "U"}</AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 mt-2">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{user?.name || "Anonymous"}</p>
                <p className="text-xs leading-none text-muted-foreground">
                  {user?.email || "anonymous@example.com"}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => router.push(`/${user?.role === "organizer" ? "organizer" : "volunteer"}`)}>
                <UserIcon className="mr-2 h-4 w-4" />
                <span>Dashboard</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.push("/settings")}>
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={handleLogout} className="text-red-500 focus:text-red-600 focus:bg-red-500/10 cursor-pointer">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
