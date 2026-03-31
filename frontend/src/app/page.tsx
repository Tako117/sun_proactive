"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Sparkles, ShieldCheck, HeartPulse, BrainCircuit, Globe } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-orange-500/30">
      <header className="sticky top-0 z-50 border-b bg-background/60 backdrop-blur-2xl">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-gradient-to-br from-orange-500 to-amber-600 p-2 rounded-xl text-white group-hover:scale-105 transition-transform shadow-lg shadow-orange-500/20">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-muted-foreground">
              Sun Proactive
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <Link href="#features" className="hover:text-foreground transition-colors">Features</Link>
            <Link href="#how-it-works" className="hover:text-foreground transition-colors">How it works</Link>
            <Link href="#impact" className="hover:text-foreground transition-colors">Impact</Link>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <div className="h-6 w-[1px] bg-border hidden sm:block"></div>
            <Link href="/login" className="hidden sm:block text-sm font-medium hover:text-orange-500 transition-colors">
              Sign In
            </Link>
            <Link href="/organizer">
              <Button className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-6 shadow-xl hover:shadow-2xl transition-all">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-40 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/10 rounded-full blur-[120px] -z-10" />
          <div className="container mx-auto px-6 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, type: "spring" }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 font-medium text-sm mb-8 border border-orange-500/20 shadow-sm"
            >
              <Sparkles className="h-4 w-4" />
              <span>Next Generation Volunteering</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-6xl md:text-8xl font-bold tracking-tighter max-w-4xl mx-auto leading-[1.1]"
            >
              Social impact, powered by <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-600">AI</span>.
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-8 text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              The intelligent marketplace where passionate volunteers meet organizations running the world's most vital social tasks.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/organizer">
                <Button size="lg" className="h-14 px-8 text-base rounded-full gap-2 bg-gradient-to-r from-orange-500 to-amber-600 text-white hover:from-orange-600 hover:to-amber-700 shadow-xl shadow-orange-500/20 border-none transition-all hover:scale-105 w-full sm:w-auto">
                  I want to organize
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/volunteer">
                <Button size="lg" variant="outline" className="h-14 px-8 text-base rounded-full gap-2 border-border/50 bg-background/50 backdrop-blur-sm hover:bg-muted/50 transition-all w-full sm:w-auto">
                  I want to volunteer
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Dashboard Preview */}
        <section className="relative px-6 max-w-6xl mx-auto -mt-20 z-20 perspective-[2000px]">
          <motion.div
            initial={{ opacity: 0, rotateX: 20, y: 40 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, type: "spring", bounce: 0.3 }}
            className="rounded-2xl md:rounded-[2rem] border bg-background/50 backdrop-blur-xl shadow-2xl p-2 md:p-4 overflow-hidden"
          >
            <div className="rounded-xl overflow-hidden border bg-muted/30 aspect-video relative flex items-center justify-center">
               <div className="absolute inset-x-0 top-0 h-10 border-b flex items-center px-4 gap-2 bg-background/80">
                 <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                 <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                 <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
               </div>
               
               <div className="w-full h-full pt-10 px-8 flex gap-8">
                 <div className="hidden md:flex flex-col gap-4 w-48 py-8 border-r h-full opacity-50">
                    <div className="h-8 w-full bg-muted rounded-md mb-8"></div>
                    <div className="h-4 w-2/3 bg-muted rounded-md mb-2"></div>
                    <div className="h-4 w-full bg-muted rounded-md mb-2"></div>
                    <div className="h-4 w-4/5 bg-muted rounded-md mb-2"></div>
                 </div>
                 <div className="flex-1 py-8 space-y-6">
                    <div className="h-10 w-1/3 bg-muted rounded-lg mb-8"></div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="h-24 bg-orange-500/10 border border-orange-500/20 rounded-xl"></div>
                      <div className="h-24 bg-muted rounded-xl"></div>
                      <div className="h-24 bg-muted rounded-xl"></div>
                    </div>
                    <div className="h-48 bg-muted rounded-xl"></div>
                 </div>
               </div>
            </div>
          </motion.div>
        </section>

        {/* Features Split */}
        <section id="features" className="py-32 bg-muted/30">
          <div className="container mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">A unified platform for impact.</h2>
              <p className="text-xl text-muted-foreground w-full max-w-2xl mx-auto">Purpose-built tools for both organizers running events, and volunteers ready to take action.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
              {/* Organizer Features */}
              <div className="p-8 rounded-3xl bg-background border shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <BrainCircuit className="w-48 h-48 rotate-12" />
                </div>
                <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-8 border border-blue-500/20">
                  <BrainCircuit className="h-7 w-7 text-blue-500" />
                </div>
                <h3 className="text-2xl font-bold mb-4">For Organizers</h3>
                <ul className="space-y-4">
                  {[
                    "Conversational AI task creation",
                    "Automated volunteer matching",
                    "Smart dashboard insights",
                    "AI image verification for proof of work"
                  ].map((f, i) => (
                    <li key={i} className="flex gap-3 text-muted-foreground">
                      <ShieldCheck className="h-5 w-5 text-blue-500 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/organizer">
                  <Button className="mt-8 rounded-full" variant="outline">
                    View Organizer Flow
                  </Button>
                </Link>
              </div>

              {/* Volunteer Features */}
              <div className="p-8 rounded-3xl bg-background border shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden group">
                <div className="absolute top-0 left-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <HeartPulse className="w-48 h-48 -rotate-12" />
                </div>
                <div className="w-14 h-14 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-8 border border-orange-500/20">
                  <HeartPulse className="h-7 w-7 text-orange-500" />
                </div>
                <h3 className="text-2xl font-bold mb-4">For Volunteers</h3>
                <ul className="space-y-4">
                  {[
                    "Personalized task feeds",
                    "RAG-powered task Q&A assistant",
                    "Beautiful impact profiles",
                    "Seamless proof uploads"
                  ].map((f, i) => (
                    <li key={i} className="flex gap-3 text-muted-foreground">
                      <ShieldCheck className="h-5 w-5 text-orange-500 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/volunteer">
                  <Button className="mt-8 rounded-full" variant="outline">
                    View Volunteer Flow
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="py-12 border-t bg-background">
        <div className="container mx-auto px-6 text-center text-muted-foreground">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Globe className="h-5 w-5" />
            <span className="font-semibold">Sun Proactive</span>
          </div>
          <p>© 2026 Sun Proactive. Building for a better tomorrow.</p>
        </div>
      </footer>
    </div>
  )
}
