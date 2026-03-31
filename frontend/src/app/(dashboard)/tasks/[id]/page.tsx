"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { MapPin, Users, Calendar, Clock, MessageSquare, ShieldCheck, UserCheck, Bot, Send, UploadCloud, CheckCircle2, ChevronRight, Check, Sparkles, Loader2 } from "lucide-react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { useStore } from "@/lib/store/useStore"

const MATCHES = [
  { id: 1, name: "Alex Chen", score: 98, skills: ["Gardening", "Physical stamina"], matchReason: "High skill overlap and proximity to location.", avatar: "https://i.pravatar.cc/150?u=a1" },
  { id: 2, name: "Sarah Miller", score: 92, skills: ["Teamwork", "First Aid"], matchReason: "Previous experience in 4 similar outdoor events.", avatar: "https://i.pravatar.cc/150?u=s2" },
  { id: 3, name: "David Kim", score: 85, skills: ["Reliability"], matchReason: "Available exactly during the required timeframe.", avatar: "https://i.pravatar.cc/150?u=d3" },
]

export default function TaskDetailPage({ params }: { params: { id: string } }) {
  const { id } = params
  const tasks = useStore(state => state.tasks)
  const task = tasks.find(t => t.id === id)

  const [chatInput, setChatInput] = useState("")
  const [chatMessages, setChatMessages] = useState([
    { role: "assistant", text: `Hi! I'm the AI Assistant for the ${task?.title || 'task'}. You can ask me anything about the location, tools needed, or schedule!` }
  ])
  const [isTyping, setIsTyping] = useState(false)
  const [uploadStatus, setUploadStatus] = useState<"idle" | "uploading" | "verifying" | "success">("idle")

  if (!task) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center h-[50vh]">
        <h2 className="text-2xl font-bold mb-2">Task Not Found</h2>
        <p className="text-muted-foreground mb-4">The task you are looking for does not exist or has been removed.</p>
        <Button onClick={() => window.history.back()}>Go Back</Button>
      </div>
    )
  }

  const handleChat = (e: React.FormEvent) => {
    e.preventDefault()
    if (!chatInput.trim()) return
    
    setChatMessages(prev => [...prev, { role: "user", text: chatInput }])
    setChatInput("")
    setIsTyping(true)
    
    setTimeout(() => {
      setChatMessages(prev => [...prev, { role: "assistant", text: "Based on the organizer's notes, gloves and trash bags will be provided at the meeting point. It's recommended to bring your own reusable water bottle." }])
      setIsTyping(false)
    }, 1500)
  }

  const handleImageUpload = () => {
    setUploadStatus("uploading")
    setTimeout(() => {
      setUploadStatus("verifying")
      setTimeout(() => setUploadStatus("success"), 2000)
    }, 1500)
  }

  return (
    <div className="space-y-8 pb-10">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row justify-between items-start gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Badge variant="outline" className="bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20">Active</Badge>
            <span className="text-sm font-medium text-muted-foreground">{task.id}</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">{task.title}</h1>
          <div className="flex items-center gap-4 mt-3 text-muted-foreground text-sm">
            <div className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {task.date}</div>
            {task.time && <div className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {task.time}</div>}
            <div className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {task.location}</div>
          </div>
        </div>

        <Card className="min-w-[280px] bg-gradient-to-br from-card to-muted/20 border-none shadow-md">
           <CardContent className="p-4 flex gap-4 items-center">
             <div className="flex-1">
               <div className="text-sm font-medium text-muted-foreground mb-1">Volunteers</div>
               <div className="text-2xl font-bold flex items-baseline gap-2">
                 {task.currentVolunteers} <span className="text-base font-normal text-muted-foreground">/ {task.volunteersNeeded}</span>
               </div>
               <Progress value={(task.currentVolunteers / task.volunteersNeeded) * 100} className="h-1.5 mt-2 transition-all" />
             </div>
             <Button className="shrink-0 bg-foreground text-background hover:bg-foreground/90 rounded-xl">Manage</Button>
           </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="w-full justify-start h-12 p-1 bg-muted/50 rounded-xl mb-6">
          <TabsTrigger value="overview" className="rounded-lg data-[state=active]:shadow-sm">Overview</TabsTrigger>
          <TabsTrigger value="matches" className="rounded-lg data-[state=active]:shadow-sm flex items-center gap-2">
            <UserCheck className="w-4 h-4" /> Matches
            <Badge variant="secondary" className="ml-1 h-5 text-xs bg-orange-500 text-white hover:bg-orange-600">3 New</Badge>
          </TabsTrigger>
          <TabsTrigger value="chat" className="rounded-lg data-[state=active]:shadow-sm">
             <Bot className="w-4 h-4 mr-2 text-blue-500" /> AI Assistant
          </TabsTrigger>
          <TabsTrigger value="verification" className="rounded-lg data-[state=active]:shadow-sm">
            <ShieldCheck className="w-4 h-4 mr-2" /> Proof Verification
          </TabsTrigger>
        </TabsList>
        
        {/* OVERVIEW TAB */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="md:col-span-2 border-none shadow-sm bg-card/50">
              <CardHeader>
                <CardTitle>Task Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 text-foreground/80 leading-relaxed">
                <p>{task.description}</p>
                <div className="space-y-3">
                  <h4 className="font-semibold text-foreground">Required Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {task.requiredSkills?.map((s: string) => <Badge key={s} variant="secondary" className="bg-muted">{s}</Badge>)}
                  </div>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold text-foreground">Soft Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {task.softSkills?.map((s: string) => <Badge key={s} variant="outline">{s}</Badge>)}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-card/50">
              <CardHeader>
                 <CardTitle>Organizer</CardTitle>
              </CardHeader>
              <CardContent>
                 <div className="flex items-center gap-4 p-4 border rounded-xl bg-background/50">
                   <Avatar className="h-12 w-12 border-2 border-border shadow-sm">
                     <AvatarImage src={task.organizer.avatar} />
                     <AvatarFallback>{task.organizer.name[0]}</AvatarFallback>
                   </Avatar>
                   <div>
                     <p className="font-semibold">{task.organizer.name}</p>
                     <p className="text-sm text-muted-foreground flex items-center gap-1 mt-0.5">
                       <ShieldCheck className="w-3.5 h-3.5 text-green-500" /> Verified Org
                     </p>
                   </div>
                 </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* MATCHES TAB */}
        <TabsContent value="matches">
          <Card className="border-none shadow-sm bg-card/50">
            <CardHeader>
              <CardTitle>AI Volunteer Matches</CardTitle>
              <CardDescription>Volunteers ranked by compatibility with task requirements.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {MATCHES.map((match, i) => (
                <div key={match.id} className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-xl border bg-background/50 hover:bg-muted/30 transition-colors">
                  <div className="flex items-start gap-4 flex-1">
                    <Avatar className="h-12 w-12 border-2 border-border/50">
                      <AvatarImage src={match.avatar} />
                      <AvatarFallback>{match.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="space-y-1 w-full max-w-sm">
                      <div className="flex items-center gap-2 font-semibold">
                        {match.name}
                        {i === 0 && <Badge className="bg-orange-500 hover:bg-orange-600 text-[10px] h-5 px-1.5">Top Match</Badge>}
                      </div>
                      <div className="text-sm text-muted-foreground flex items-start gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 mt-0.5 text-orange-500 shrink-0" />
                        <span className="leading-tight">{match.matchReason}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto mt-4 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0 md:pl-6 md:border-l">
                    <div className="flex flex-col items-center">
                       <span className="text-xs text-muted-foreground font-medium mb-1 uppercase tracking-wider">Match Score</span>
                       <div className="relative w-12 h-12 flex items-center justify-center">
                          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                            <path strokeDasharray="100, 100" className="text-muted stroke-current" strokeWidth="3" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                            <path strokeDasharray={`${match.score}, 100`} className={`${match.score > 90 ? 'text-green-500' : 'text-orange-500'} stroke-current`} strokeWidth="3" fill="none" strokeLinecap="round" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                          </svg>
                          <span className="absolute font-semibold text-sm">{match.score}</span>
                       </div>
                    </div>
                    <Button variant="outline" className="rounded-xl shadow-sm hover:border-orange-500 hover:text-orange-500 transition-colors">Accept</Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* AI CHAT TAB */}
        <TabsContent value="chat">
           <Card className="border shadow-sm flex flex-col h-[600px] overflow-hidden bg-card/50">
             <CardHeader className="border-b bg-background/50 px-6 py-4 flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Bot className="h-5 w-5 text-blue-500" />
                    Task RAG Assistant
                  </CardTitle>
                  <CardDescription>Ask questions based on the task documents and context.</CardDescription>
                </div>
                <Badge variant="secondary" className="bg-blue-500/10 text-blue-600 border-none">Task Knowledge Base Active</Badge>
             </CardHeader>
             
             <CardContent className="flex-1 overflow-y-auto p-6 space-y-6">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`flex items-start gap-4 max-w-[80%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}>
                     <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border shadow-sm ${msg.role === "assistant" ? "bg-blue-500/10 border-blue-500/20" : "bg-primary/10 border-primary/20"}`}>
                       {msg.role === "assistant" ? <Bot className="w-4 h-4 text-blue-600 dark:text-blue-400" /> : <UserCheck className="w-4 h-4 text-primary" />}
                     </div>
                     <div className={`rounded-2xl px-5 py-3.5 shadow-sm text-sm ${msg.role === "user" ? "bg-foreground text-background" : "bg-background border text-foreground"}`}>
                       {msg.text}
                     </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex items-center gap-4 mr-auto max-w-[80%]">
                    <div className="w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    </div>
                     <div className="bg-background border rounded-2xl px-5 py-4 shadow-sm flex gap-1.5 items-center">
                      <span className="w-2 h-2 rounded-full bg-blue-500/50 animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-2 h-2 rounded-full bg-blue-500/50 animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-2 h-2 rounded-full bg-blue-500/50 animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                )}
             </CardContent>
             
             <div className="p-4 border-t bg-background/50">
                <form onSubmit={handleChat} className="relative flex items-center">
                  <Input 
                    value={chatInput}
                    onChange={e => setChatInput(e.target.value)}
                    placeholder="Ask about location, parking, what to bring..."
                    className="pr-12 py-6 rounded-2xl border-border/50 bg-background shadow-sm focus-visible:ring-1 focus-visible:ring-blue-500/50"
                  />
                  <Button type="submit" size="icon" disabled={!chatInput.trim() || isTyping} className="absolute right-1.5 rounded-xl bg-blue-500 hover:bg-blue-600 text-white h-9 w-9">
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
             </div>
           </Card>
        </TabsContent>

        {/* VERIFICATION TAB */}
        <TabsContent value="verification">
          <Card className="border-none shadow-sm bg-card/50">
            <CardHeader className="text-center pb-2">
              <CardTitle>AI Proof Verification</CardTitle>
              <CardDescription className="max-w-md mx-auto">Upload an image of your completed task. Our AI vision system will verify the proof of work to log your hours.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
               <div className="max-w-2xl mx-auto border-2 border-dashed rounded-3xl p-12 text-center relative bg-muted/20 transition-all hover:bg-muted/40">
                  {uploadStatus === "idle" && (
                     <div className="space-y-4">
                       <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center mx-auto shadow-sm border">
                         <UploadCloud className="w-8 h-8 text-muted-foreground" />
                       </div>
                       <div>
                         <p className="font-semibold text-lg">Click to upload or drag & drop</p>
                         <p className="text-sm text-muted-foreground mt-1">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
                       </div>
                       <Button onClick={handleImageUpload} className="mt-4 rounded-full bg-foreground text-background">Select Image</Button>
                     </div>
                  )}

                  {uploadStatus === "uploading" && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 py-4">
                       <Loader2 className="w-12 h-12 text-orange-500 animate-spin mx-auto" />
                       <div>
                         <p className="font-semibold text-lg">Uploading Image...</p>
                         <p className="text-sm text-muted-foreground mt-1 text-orange-500">Processing file</p>
                       </div>
                       <Progress value={65} className="w-64 mx-auto h-2" />
                    </motion.div>
                  )}

                  {uploadStatus === "verifying" && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 py-4">
                       <div className="w-16 h-16 bg-blue-500/10 border border-blue-500/20 rounded-full flex items-center justify-center mx-auto relative">
                         <Sparkles className="w-8 h-8 text-blue-500 absolute animate-pulse" />
                       </div>
                       <div>
                         <p className="font-semibold text-lg">AI Assessing Proof...</p>
                         <p className="text-sm text-muted-foreground mt-1 text-blue-500">Analyzing image content for "Park Cleanup" context</p>
                       </div>
                       <Progress value={90} className="w-64 mx-auto h-2" />
                    </motion.div>
                  )}

                  {uploadStatus === "success" && (
                    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="space-y-6 py-4">
                       <div className="w-16 h-16 bg-green-500 border border-green-600 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-green-500/20">
                         <Check className="w-8 h-8 text-white" />
                       </div>
                       <div>
                         <p className="font-semibold text-xl text-green-600 dark:text-green-500">Verification Successful!</p>
                         <p className="text-sm text-muted-foreground mt-2 max-w-sm mx-auto">AI confirmed the image matches "Park Cleanup Event". 4 hours have been logged to your profile.</p>
                       </div>
                       <div className="p-4 bg-background border rounded-xl w-64 mx-auto flex gap-3 text-left shadow-sm">
                         <img src="https://images.unsplash.com/photo-1618477461853-cf6ed80fbfc5?w=100&q=80" alt="Proof" className="w-12 h-12 rounded-lg object-cover" />
                         <div className="flex flex-col justify-center">
                            <span className="font-medium text-sm text-foreground">proof_img_024.jpg</span>
                            <span className="text-xs text-green-500 font-medium flex items-center gap-1 mt-0.5"><ShieldCheck className="w-3 h-3"/> 99% confident</span>
                         </div>
                       </div>
                    </motion.div>
                  )}
               </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
