"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Search, MapPin, Calendar, Star, Users, Briefcase } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useStore } from "@/lib/store/useStore"

export default function SearchResultsPage() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""
  const tasks = useStore(state => state.tasks)
  
  // Basic substring filter matching title, location, and description
  const filteredTasks = tasks.filter(task => {
    const q = query.toLowerCase()
    return task.title.toLowerCase().includes(q) ||
           task.location.toLowerCase().includes(q) ||
           task.description.toLowerCase().includes(q)
  })

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Search Results</h1>
        <p className="text-muted-foreground mt-1 text-sm flex items-center gap-2">
          <Search className="w-4 h-4" /> Showing results for <strong className="text-foreground">"{query}"</strong>
        </p>
      </div>

      <div className="grid gap-6">
        <Card className="border-none shadow-sm bg-card/50">
          <CardHeader>
             <CardTitle className="text-xl">Tasks found ({filteredTasks.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             {filteredTasks.length === 0 ? (
               <div className="flex flex-col items-center justify-center p-12 rounded-xl border border-dashed text-center bg-muted/20">
                 <Briefcase className="w-12 h-12 text-muted-foreground/30 mb-4" />
                 <p className="font-semibold text-foreground text-lg">No tasks match your search</p>
                 <p className="text-sm text-muted-foreground mt-1 max-w-sm">Try using different keywords or checking out the recommended tasks on your dashboard.</p>
                 <Link href="/">
                   <Button variant="outline" className="mt-4 rounded-xl text-xs h-8">Go Back</Button>
                 </Link>
               </div>
             ) : (
               filteredTasks.map(task => (
                <Link href={`/tasks/${task.id}`} key={task.id}>
                  <div className="group flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-xl border bg-background/50 hover:bg-muted/30 transition-all hover:border-orange-500/30 cursor-pointer mb-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-bold text-lg leading-tight group-hover:text-orange-500 transition-colors flex items-center gap-2">
                            {task.title}
                            {task.isUrgent && <Badge variant="destructive" className="h-5 text-[10px] px-1.5 uppercase">Urgent</Badge>}
                          </h3>
                          <p className="text-sm text-muted-foreground font-medium mt-0.5">{task.organizer.name}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground pt-1">
                        <span className="flex items-center gap-1.5 bg-background border rounded-md px-2 py-0.5"><MapPin className="w-3.5 h-3.5" /> {task.location}</span>
                        <span className="flex items-center gap-1.5 bg-background border rounded-md px-2 py-0.5"><Calendar className="w-3.5 h-3.5" /> {task.date}</span>
                        {task.requiredSkills.slice(0, 1).map(s => (
                          <span key={s} className="flex items-center gap-1.5 bg-orange-500/5 text-orange-600 dark:text-orange-400 border border-orange-500/10 rounded-md px-2 py-0.5 font-medium"><Star className="w-3 h-3" /> {s}</span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto mt-4 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0 md:pl-6 md:border-l">
                      <div className="flex flex-col text-right">
                         <span className="text-xs text-muted-foreground font-medium mb-1 uppercase tracking-wider">Availability</span>
                         <span className="text-sm font-semibold">{task.volunteersNeeded - task.currentVolunteers} slots left</span>
                      </div>
                      <Button variant="outline" className="rounded-xl shadow-sm group-hover:bg-orange-500 group-hover:text-white transition-colors border">View Details</Button>
                    </div>
                  </div>
                </Link>
               ))
             )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
