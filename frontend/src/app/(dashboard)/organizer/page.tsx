"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, Plus, Users, Calendar, AlertCircle, Sparkles } from "lucide-react"
import Link from "next/link"
import { useStore } from "@/lib/store/useStore"

export default function OrganizerDashboard() {
  const user = useStore(state => state.user)
  const tasks = useStore(state => state.tasks)

  const myTasks = tasks.filter(t => t.organizer.name === user?.name || t.organizer.name === "Green Earth" || t.organizer.name === "Sarah (Organizer)")
  const totalVolunteers = myTasks.reduce((acc, task) => acc + task.currentVolunteers, 0)
  const upcomingTasks = myTasks.slice(0, 4)

  const MOCK_STATS = [
    { label: "Active Tasks", value: myTasks.length.toString(), icon: Calendar, trend: "+2 this week" },
    { label: "Total Volunteers", value: totalVolunteers.toString(), icon: Users, trend: "+12% vs last month" },
    { label: "Hours Logged", value: (totalVolunteers * 12).toString(), icon: Clock, trend: "+450 this week" },
  ]

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user?.name?.split(" ")[0] || "Organizer"}</h1>
          <p className="text-muted-foreground mt-1">Here's what's happening with your social impact tasks today.</p>
        </div>
        <Link href="/tasks/create">
          <Button className="gap-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl shadow-lg shadow-orange-500/20">
            <Sparkles className="h-4 w-4" />
            Create AI Task
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {MOCK_STATS.map((stat, i) => (
          <Card key={i} className="border-none shadow-md bg-gradient-to-br from-card to-muted/20">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
               <CardTitle className="text-sm font-medium text-muted-foreground">
                 {stat.label}
               </CardTitle>
               <stat.icon className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
               <div className="text-3xl font-bold">{stat.value}</div>
               <p className="text-xs text-muted-foreground mt-1 text-emerald-500">{stat.trend}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-7">
        <Card className="col-span-4 border-none shadow-md bg-gradient-to-b from-card to-card/50">
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Upcoming Tasks</CardTitle>
                <CardDescription>Your tasks scheduled for the next 7 days</CardDescription>
              </div>
              <Link href="/organizer/tasks">
                <Button variant="outline" size="sm">View All</Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {upcomingTasks.length === 0 ? (
               <div className="text-center p-6 bg-muted/20 rounded-xl border border-dashed">
                 <p className="text-sm text-foreground font-medium">No tasks found</p>
                 <p className="text-xs text-muted-foreground mt-1">Create one using the AI generative tool.</p>
               </div>
            ) : upcomingTasks.map(task => (
              <div key={task.id} className="flex items-center justify-between p-4 rounded-xl border bg-background/50 hover:bg-muted/50 transition-colors">
                <div className="flex flex-col gap-1">
                  <div className="font-semibold flex items-center gap-2">
                    {task.title}
                    {task.isUrgent && <Badge variant="destructive" className="h-5 text-[10px]">Urgent</Badge>}
                  </div>
                  <div className="text-sm text-muted-foreground flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5" />
                    {task.date}
                  </div>
                </div>
                
                <div className="flex flex-col items-end gap-2 min-w-[120px]">
                  <div className="text-sm font-medium">
                    {task.currentVolunteers} / {task.volunteersNeeded} <span className="text-muted-foreground font-normal">vols</span>
                  </div>
                  <Progress value={(task.currentVolunteers / task.volunteersNeeded) * 100} className="h-2" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="col-span-3 border-orange-500/20 shadow-lg bg-orange-500/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-orange-500" />
              AI Assistant Recommendations
            </CardTitle>
            <CardDescription>Intelligent insights based on your data</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-4 p-4 rounded-xl bg-background shadow-sm border">
              <div className="mt-0.5 rounded-full p-1.5 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400">
                <AlertCircle className="h-4 w-4" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">Action Needed</h4>
                <p className="text-sm text-muted-foreground mt-1">"Food Bank Sorting" requires 8 more volunteers by Friday. Consider boosting the task or sending a specialized match notification.</p>
                <Button variant="outline" size="sm" className="mt-3 text-xs h-7">Send Notifications</Button>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 rounded-xl bg-background shadow-sm border">
               <div className="mt-0.5 rounded-full p-1.5 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                 <Users className="h-4 w-4" />
               </div>
               <div>
                 <h4 className="font-semibold text-sm">Match Insight</h4>
                 <p className="text-sm text-muted-foreground mt-1">Found 45 highly-skilled volunteers in your area interested in mentoring and education roles.</p>
                 <Button variant="outline" size="sm" className="mt-3 text-xs h-7">View Matches</Button>
               </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
