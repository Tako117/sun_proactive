"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Eye, EyeOff, Sparkles, UserPlus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ThemeToggle } from "@/components/theme-toggle"
import { useStore } from "@/lib/store/useStore"

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const login = useStore(state => state.login)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Auth Simulation
    setTimeout(() => {
      login({
        id: "usr-vol-01",
        name: "Alex Chen",
        email: "alex@example.com",
        role: "volunteer",
        avatar: "https://i.pravatar.cc/150?u=a1"
      })
      setIsLoading(false)
      router.push("/volunteer")
    }, 1000)
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background relative selection:bg-orange-500/30">
      <div className="absolute top-6 right-6 z-50">
        <ThemeToggle />
      </div>
      
      {/* Left side: Beautiful marketing area */}
      <div className="hidden lg:flex flex-col justify-between p-12 bg-muted/30 relative overflow-hidden border-r border-border/50">
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[100px] -z-10" />
        
        <Link href="/" className="flex items-center gap-2 w-max">
          <div className="bg-gradient-to-br from-orange-500 to-amber-600 p-2 rounded-xl text-white shadow-lg shadow-orange-500/20">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="font-bold text-xl tracking-tight">Sun Proactive</span>
        </Link>
        
        <div className="max-w-md mt-auto mb-12 relative z-10">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2 }}
          >
            <h2 className="text-4xl font-bold tracking-tight mb-4">Join the movement. <br/>Drive change.</h2>
            <p className="text-lg text-muted-foreground">
              Create an account to discover social tasks that match your skills, values, and availability. Or sign up to find volunteers for your next initiative.
            </p>
          </motion.div>
        </div>

        <div className="flex gap-2">
          <div className="h-2 w-2 bg-muted-foreground/30 rounded-full"></div>
          <div className="h-2 w-12 bg-foreground rounded-full"></div>
          <div className="h-2 w-2 bg-muted-foreground/30 rounded-full"></div>
        </div>
      </div>

      {/* Right side: Signup form */}
      <div className="flex items-center justify-center p-8 h-full z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-[440px]"
        >
          <div className="lg:hidden flex items-center gap-2 w-max mx-auto mb-12">
            <div className="bg-gradient-to-br from-orange-500 to-amber-600 p-2 rounded-xl text-white shadow-lg shadow-orange-500/20">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="font-bold text-xl tracking-tight">Sun Proactive</span>
          </div>

          <Card className="border-none shadow-none bg-transparent">
            <CardHeader className="px-0 pt-0">
              <CardTitle className="text-3xl font-bold tracking-tight">Create an account</CardTitle>
              <CardDescription className="text-base text-muted-foreground">
                Join our community and start making an impact today.
              </CardDescription>
            </CardHeader>
            <CardContent className="px-0 mt-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-2">
                     <Label htmlFor="firstName" className="font-semibold text-foreground/80">First Name</Label>
                     <Input 
                       id="firstName" 
                       placeholder="Jane" 
                       required
                       className="h-12 bg-muted/40 focus-visible:bg-background transition-colors border-border/50"
                     />
                   </div>
                   <div className="space-y-2">
                     <Label htmlFor="lastName" className="font-semibold text-foreground/80">Last Name</Label>
                     <Input 
                       id="lastName" 
                       placeholder="Doe" 
                       required
                       className="h-12 bg-muted/40 focus-visible:bg-background transition-colors border-border/50"
                     />
                   </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email" className="font-semibold text-foreground/80">Email</Label>
                  <Input 
                    id="email" 
                    placeholder="name@example.com" 
                    type="email" 
                    autoCapitalize="none"
                    autoComplete="email"
                    autoCorrect="off"
                    required
                    className="h-12 bg-muted/40 focus-visible:bg-background transition-colors border-border/50"
                  />
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="font-semibold text-foreground/80">Password</Label>
                  </div>
                  <div className="relative">
                    <Input 
                      id="password" 
                      type={showPassword ? "text" : "password"} 
                      required
                      placeholder="••••••••"
                      className="h-12 bg-muted/40 focus-visible:bg-background transition-colors border-border/50 pr-10"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1 transition-colors"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff strokeWidth={2} className="h-4 w-4" /> : <Eye strokeWidth={2} className="h-4 w-4" />}
                    </button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">Must be at least 8 characters long.</p>
                </div>

                <Button type="submit" className="w-full h-12 bg-foreground text-background hover:bg-foreground/90 rounded-xl font-semibold mt-4 shadow-xl text-md" disabled={isLoading}>
        {isLoading ? (
                    <span className="flex items-center gap-2">
                      <div className="h-4 w-4 border-2 border-background border-t-transparent rounded-full animate-spin"></div>
                      Creating account...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <UserPlus className="w-4 h-4" />
                      Create Account
                    </span>
                  )}
                </Button>
                
                <div className="relative py-4">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-border/60" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground font-medium">Or continue with</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" type="button" className="h-11 rounded-lg border-border/50 bg-background hover:bg-muted/50 transition-colors">
                    GitHub
                  </Button>
                  <Button variant="outline" type="button" className="h-11 rounded-lg border-border/50 bg-background hover:bg-muted/50 transition-colors">
                    Google
                  </Button>
                </div>
              </form>
            </CardContent>
            <CardFooter className="flex flex-wrap items-center justify-center gap-2 px-0 mt-8 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-foreground hover:text-orange-500 dark:hover:text-orange-400 underline underline-offset-4 transition-colors"
              >
                Log in
              </Link>
            </CardFooter>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
