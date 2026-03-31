"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MapPin, Calendar, Clock, Sparkles, Award, Star, History, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { useStore } from "@/lib/store/useStore"

export default function VolunteerDashboard() {
  const user = useStore(state => state.user)
  const tasks = useStore(state => state.tasks)
  
  // Fake match score logic for visual purposes
  const getMatchScore = (id: string) => {
    let hash = 0
    for (let i = 0; i < id.length; i++) hash = id.charCodeAt(i) + ((hash << 5) - hash)
    return Math.max(70, Math.min(99, Math.abs(hash % 30) + 70))
  }

  const SUGGESTED_TASKS = tasks.slice(0, 3).map(t => ({
    id: t.id,
    title: t.title,
    org: t.organizer.name,
    distance: "1.2 miles",
    date: t.date,
    matchScore: getMatchScore(t.id),
    skillsMatched: t.requiredSkills.slice(0, 1)
  }))

  const VOLUNTEER = {
    name: user?.name || "Alex Chen",
    role: "Community Catalyst",
    bio: "Passionate about urban farming, education, and organizing community cleanups. Always ready to lend a hand for a better neighborhood.",
    avatar: user?.avatar || "https://i.pravatar.cc/150?u=a1",
    location: "New York, NY",
    joined: "March 2025",
    hoursLogged: 124,
    tasksCompleted: 18,
    skills: ["Gardening", "Event Coordination", "First Aid", "Public Speaking"],
    interests: ["Environment", "Elderly Care", "Education"],
  }

  return (
    <div className="space-y-8 pb-10">
      {/* Profile Header Block */}
      <div className="relative rounded-3xl bg-muted/30 border overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-orange-400 to-amber-600"></div>
        <div className="px-8 pb-8 pt-0 flex flex-col md:flex-row gap-6 items-start md:items-end -mt-12 relative z-10">
          <Avatar className="h-28 w-28 rounded-2xl border-4 border-background bg-background shadow-lg">
            <AvatarImage src={VOLUNTEER.avatar} />
            <AvatarFallback>{VOLUNTEER.name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-1">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold">{VOLUNTEER.name}</h1>
              <Badge className="bg-orange-500/10 text-orange-600 dark:text-orange-400 hover:bg-orange-500/20 shadow-none border-none">
                {VOLUNTEER.role}
              </Badge>
            </div>
            <p className="text-muted-foreground max-w-2xl">{VOLUNTEER.bio}</p>
            <div className="flex items-center gap-4 text-sm text-foreground/80 mt-2 font-medium">
              <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {VOLUNTEER.location}</span>
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Joined {VOLUNTEER.joined}</span>
            </div>
          </div>
          <div className="flex flex-col gap-2 min-w-[200px] w-full md:w-auto mt-4 md:mt-0">
             <div className="flex justify-between items-center text-sm font-medium">
               <span>Profile Strength</span>
               <span className="text-orange-500">85%</span>
             </div>
             <Progress value={85} className="h-2" />
             <Button variant="outline" className="w-full mt-2 rounded-xl text-xs h-8">Complete Profile</Button>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-7 gap-6">
        
        {/* Left Column: Stats & Attributes */}
        <div className="md:col-span-2 space-y-6">
          <Card className="border-none shadow-sm bg-card/50">
            <CardHeader className="pb-4">
               <CardTitle className="text-lg">Impact Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="flex items-center gap-4 border rounded-xl p-3 bg-background/50">
                 <div className="p-2.5 bg-orange-500/10 text-orange-500 rounded-lg">
                   <Clock className="w-5 h-5" />
                 </div>
                 <div>
                   <div className="text-2xl font-bold">{VOLUNTEER.hoursLogged}<span className="text-sm font-medium text-muted-foreground ml-1">hrs</span></div>
                   <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Logged</p>
                 </div>
               </div>
               <div className="flex items-center gap-4 border rounded-xl p-3 bg-background/50">
                 <div className="p-2.5 bg-blue-500/10 text-blue-500 rounded-lg">
                   <Award className="w-5 h-5" />
                 </div>
                 <div>
                   <div className="text-2xl font-bold">{VOLUNTEER.tasksCompleted}</div>
                   <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Completed</p>
                 </div>
               </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-card/50">
            <CardHeader className="pb-4">
               <CardTitle className="text-lg">Skills & Interests</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Verified Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {VOLUNTEER.skills.map(s => (
                    <Badge key={s} variant="secondary" className="bg-orange-500/10 text-orange-700 dark:text-orange-400 border-none font-medium hover:bg-orange-500/20">{s}</Badge>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Interests</h4>
                <div className="flex flex-wrap gap-2">
                  {VOLUNTEER.interests.map(s => (
                    <Badge key={s} variant="outline" className="border-border/60 text-muted-foreground">{s}</Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Matched Tasks & Timeline */}
        <div className="md:col-span-5 space-y-6">
           <Card className="border-none shadow-sm bg-gradient-to-br from-card to-card/50">
             <CardHeader className="flex flex-row items-center justify-between">
                <div>
                   <CardTitle className="flex items-center gap-2">
                     <Sparkles className="w-5 h-5 text-orange-500" />
                     For You
                   </CardTitle>
                   <CardDescription>AI-curated tasks perfectly matched to your skills and location.</CardDescription>
                </div>
                <Link href="/search">
                  <Button variant="ghost" className="text-orange-500 hover:text-orange-600 hover:bg-orange-500/10 hidden sm:flex">Browse All</Button>
                </Link>
             </CardHeader>
             <CardContent className="space-y-4">
                {SUGGESTED_TASKS.map((task) => (
                  <Link href={`/tasks/${task.id}`} key={task.id}>
                    <div className="group flex flex-col sm:flex-row gap-4 p-5 rounded-xl border bg-background/50 hover:bg-muted/50 transition-all hover:border-orange-500/30 cursor-pointer mb-4">
                      <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-orange-500/5 min-w-[80px] border border-orange-500/10 group-hover:bg-orange-500/10 transition-colors">
                        <span className="text-xs font-semibold text-orange-600 dark:text-orange-400 capitalize tracking-wider mb-1">Match</span>
                        <div className="relative w-12 h-12 flex items-center justify-center">
                            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                              <path strokeDasharray="100, 100" className="text-muted stroke-current" strokeWidth="3" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                              <path strokeDasharray={`${task.matchScore}, 100`} className={`${task.matchScore > 90 ? 'text-green-500' : 'text-orange-500'} stroke-current transition-all duration-1000 ease-out`} strokeWidth="3" fill="none" strokeLinecap="round" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                            </svg>
                            <span className="absolute font-bold text-sm">{task.matchScore}</span>
                        </div>
                      </div>
                      
                      <div className="flex-1 space-y-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-bold text-lg leading-tight group-hover:text-orange-500 transition-colors">{task.title}</h3>
                            <p className="text-sm text-muted-foreground font-medium">{task.org}</p>
                          </div>
                          <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-orange-500 transition-colors -mt-1 sm:mt-0 shrink-0" />
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground pt-1">
                          <span className="flex items-center gap-1.5 bg-background border rounded-md px-2 py-0.5"><MapPin className="w-3.5 h-3.5" /> {task.distance}</span>
                          <span className="flex items-center gap-1.5 bg-background border rounded-md px-2 py-0.5"><Calendar className="w-3.5 h-3.5" /> {task.date}</span>
                          {task.skillsMatched.map(s => (
                            <span key={s} className="flex items-center gap-1.5 bg-orange-500/5 text-orange-600 dark:text-orange-400 border border-orange-500/10 rounded-md px-2 py-0.5 font-medium"><Star className="w-3 h-3" /> {s}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
             </CardContent>
           </Card>

           <Card className="border-none shadow-sm bg-card/50">
             <CardHeader>
               <CardTitle className="flex items-center gap-2">
                 <History className="w-5 h-5" />
                 Recent Activity Timeline
               </CardTitle>
             </CardHeader>
             <CardContent>
               <div className="space-y-6 border-l-2 border-muted ml-3 pl-6 relative">
                 <div className="relative">
                   <div className="absolute -left-[31px] bg-background border-2 border-green-500 w-4 h-4 rounded-full mt-1"></div>
                   <div className="flex justify-between items-start">
                     <div>
                       <h4 className="font-semibold text-green-600 dark:text-green-500">Proof Verified</h4>
                       <p className="text-sm font-medium mt-0.5">Central Park Cleanup</p>
                       <p className="text-sm text-muted-foreground mt-1">4 hours logged successfully to your profile via AI verification.</p>
                     </div>
                     <span className="text-xs text-muted-foreground">Today</span>
                   </div>
                 </div>
                 <div className="relative">
                   <div className="absolute -left-[31px] bg-background border-2 border-blue-500 w-4 h-4 rounded-full mt-1"></div>
                   <div className="flex justify-between items-start">
                     <div>
                       <h4 className="font-semibold text-blue-600 dark:text-blue-500">Task Completed</h4>
                       <p className="text-sm font-medium mt-0.5">Central Park Cleanup</p>
                     </div>
                     <span className="text-xs text-muted-foreground">Oct 24</span>
                   </div>
                 </div>
                 <div className="relative">
                   <div className="absolute -left-[31px] bg-background border-2 border-orange-500 w-4 h-4 rounded-full mt-1"></div>
                   <div className="flex justify-between items-start">
                     <div>
                       <h4 className="font-semibold text-orange-600 dark:text-orange-500">Accepted Match</h4>
                       <p className="text-sm font-medium mt-0.5">Central Park Cleanup</p>
                     </div>
                     <span className="text-xs text-muted-foreground">Oct 12</span>
                   </div>
                 </div>
               </div>
             </CardContent>
           </Card>
        </div>
      </div>
    </div>
  )
}
