"use client"

import Link from "next/link"
import { Plus, Users, Calendar, MapPin, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useStore } from "@/lib/store/useStore"

export default function OrganizerTasksPage() {
  const tasks = useStore(state => state.tasks)
  const user = useStore(state => state.user)

  // Filter tasks created by the current organizer mock session 
  // (In a real app this would be an API query)
  const myTasks = tasks.filter(t => t.organizer.name === user?.name || t.organizer.name === "Sarah (Organizer)")

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Manage Tasks</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            View and manage the volunteering opportunities you've created.
          </p>
        </div>
        <Link href="/tasks/create">
          <Button className="rounded-full shadow-sm bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Create AI Task
          </Button>
        </Link>
      </div>

      <div className="grid gap-6">
        <Card className="border-none shadow-sm bg-card/50">
          <CardHeader>
            <CardTitle className="text-xl">Active Events</CardTitle>
            <CardDescription>Your current and upcoming events seeking volunteers.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {myTasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-12 rounded-xl border border-dashed bg-muted/10 text-center">
                <Sparkles className="w-10 h-10 text-orange-500 mb-3" />
                <p className="font-semibold text-foreground text-lg">No active tasks found</p>
                <p className="text-sm text-muted-foreground mt-1 max-w-sm">Use our AI Interviewer tool to rapidly draft and publish your first volunteering opportunity!</p>
                <Link href="/tasks/create">
                  <Button variant="outline" className="mt-4 rounded-xl text-xs h-8">Try AI Creator</Button>
                </Link>
              </div>
            ) : (
              myTasks.map((task) => (
                <div key={task.id} className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-xl border bg-background/50 hover:bg-muted/30 transition-colors">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-lg">{task.title}</h3>
                      {task.status && (
                        <Badge variant="secondary" className="bg-orange-500/10 text-orange-600 dark:text-orange-400 border-none font-medium h-5 hover:bg-orange-500/20">
                          {task.status}
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground font-medium flex-wrap">
                      <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {task.date}</span>
                      <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {task.location}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto mt-4 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0 md:pl-6 md:border-l">
                    <div className="flex flex-col min-w-32">
                      <div className="flex justify-between items-end mb-1">
                        <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Filled</span>
                        <span className="text-sm font-bold flex items-center gap-1">{task.currentVolunteers}/{task.volunteersNeeded} <Users className="w-3.5 h-3.5 text-muted-foreground"/></span>
                      </div>
                      <Progress value={(task.currentVolunteers/task.volunteersNeeded)*100} className="h-1.5" />
                    </div>
                    <Link href={`/tasks/${task.id}`}>
                      <Button variant="outline" className="rounded-xl shadow-sm text-sm h-8 shrink-0">View Details</Button>
                    </Link>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
