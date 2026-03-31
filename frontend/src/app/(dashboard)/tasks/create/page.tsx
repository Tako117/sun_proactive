"use client"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Bot, Send, Sparkles, User, CheckCircle2, ChevronRight, X, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { useStore } from "@/lib/store/useStore"

type Message = {
  id: string
  role: "user" | "assistant"
  text: string
  timestamp: Date
}

type TaskDraft = {
  title: string
  description: string
  location: string
  skills: string[]
  volunteersNeeded: number | null
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: "1",
    role: "assistant",
    text: "Hi there! I'm here to help you create a new volunteer task. To get started, just tell me briefly what kind of help you need.",
    timestamp: new Date()
  }
]

export default function CreateTaskPage() {
  const router = useRouter()
  const addTask = useStore(state => state.addTask)
  
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES)
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [isPublishing, setIsPublishing] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  
  const [taskDraft, setTaskDraft] = useState<TaskDraft>({
    title: "",
    description: "",
    location: "",
    skills: [],
    volunteersNeeded: null
  })

  // Calculate completeness based on missing fields
  const getCompleteness = () => {
    let score = 0
    if (taskDraft.title) score += 20
    if (taskDraft.description) score += 20
    if (taskDraft.location) score += 20
    if (taskDraft.skills.length > 0) score += 20
    if (taskDraft.volunteersNeeded) score += 20
    return score
  }

  const completionScore = getCompleteness()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: inputValue.trim(),
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMsg])
    setInputValue("")
    setIsTyping(true)

    // Mock AI Response Logic based on conversation state
    setTimeout(() => {
      let aiResponse = ""
      
      if (!taskDraft.title) {
        setTaskDraft(prev => ({ ...prev, title: "Park Cleanup Event", description: userMsg.text }))
        aiResponse = "Got it! A park cleanup sounds like a great initiative. I've drafted a title. Where specifically will this take place?"
      } else if (!taskDraft.location) {
        setTaskDraft(prev => ({ ...prev, location: userMsg.text }))
        aiResponse = "Great, setting the location. What kind of skills or soft skills should the volunteers have for this?"
      } else if (taskDraft.skills.length === 0) {
         setTaskDraft(prev => ({ ...prev, skills: userMsg.text.split(',').map(s => s.trim()) }))
         aiResponse = "Perfect, I added those skills. Finally, how many volunteers do you estimate you'll need?"
      } else if (!taskDraft.volunteersNeeded) {
        setTaskDraft(prev => ({ ...prev, volunteersNeeded: parseInt(userMsg.text) || 10 }))
        aiResponse = "Excellent! You can review the drafted task on the right. If it looks good, just click the create button!"
      } else {
        aiResponse = "Is there anything else you'd like to adjust in the task description?"
      }

      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        text: aiResponse,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, assistantMsg])
      setIsTyping(false)
    }, 1500)
  }

  const handlePublish = () => {
    if (completionScore < 100) return
    setIsPublishing(true)
    
    setTimeout(() => {
      addTask({
        title: taskDraft.title,
        description: taskDraft.description,
        location: taskDraft.location,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        requiredSkills: taskDraft.skills.slice(0, 2),
        softSkills: taskDraft.skills.slice(2),
        volunteersNeeded: taskDraft.volunteersNeeded || 10,
      })
      router.push("/organizer/tasks")
    }, 1000)
  }

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col pt-2 pb-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Task Builder</h1>
          <p className="text-muted-foreground mt-1 text-sm">Create highly-matched tasks through conversation.</p>
        </div>
        <div className="flex items-center gap-4 bg-muted/50 p-3 rounded-xl border">
           <div className="flex flex-col gap-1 w-32">
             <div className="text-xs font-medium flex justify-between">
               <span>Completeness</span>
               <span className="text-orange-500">{completionScore}%</span>
             </div>
             <Progress value={completionScore} className="h-1.5" />
           </div>
           {completionScore === 100 ? (
             <Button onClick={handlePublish} disabled={isPublishing} className="bg-orange-600 hover:bg-orange-700 text-white rounded-lg gap-2 text-sm h-9">
               {isPublishing ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />} 
               Publish Task
             </Button>
           ) : (
             <Button disabled variant="outline" className="rounded-lg h-9 text-sm">
               Publish Task
             </Button>
           )}
        </div>
      </div>

      <div className="flex-1 min-h-0 grid lg:grid-cols-5 gap-6">
        
        {/* Left Panel: Chat Interface */}
        <Card className="lg:col-span-3 flex flex-col border shadow-sm bg-gradient-to-b from-card to-card/50 overflow-hidden">
          <CardHeader className="border-b bg-background/50 px-6 py-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Bot className="h-5 w-5 text-orange-500" />
              Interview Assistant
            </CardTitle>
          </CardHeader>
          
          <CardContent className="flex-1 overflow-y-auto p-6 space-y-6 flex flex-col relative w-full overflow-x-hidden pt-4 pb-4">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className={`flex items-start gap-4 max-w-[85%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
                >
                  <div className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center border shadow-sm ${msg.role === "assistant" ? "bg-orange-500/10 border-orange-500/20" : "bg-primary/10 border-primary/20"}`}>
                    {msg.role === "assistant" ? <Bot className="w-4 h-4 text-orange-600 dark:text-orange-400" /> : <User className="w-4 h-4 text-primary" />}
                  </div>
                  <div className={`rounded-2xl px-5 py-3.5 shadow-sm text-sm ${
                    msg.role === "user" 
                      ? "bg-foreground text-background" 
                      : "bg-background border text-foreground"
                  }`}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-4 mr-auto max-w-[80%]"
                >
                  <div className="w-8 h-8 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                  </div>
                   <div className="bg-background border rounded-2xl px-5 py-4 shadow-sm flex gap-1.5 items-center">
                    <span className="w-2 h-2 rounded-full bg-orange-500/50 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 rounded-full bg-orange-500/50 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 rounded-full bg-orange-500/50 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={messagesEndRef} className="h-4 min-h-4"></div>
          </CardContent>
          
          <div className="p-4 border-t bg-background/50 backdrop-blur-sm">
            <form onSubmit={handleSendMessage} className="relative flex items-center">
              <Input 
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                placeholder="Type your response..."
                className="pr-12 py-6 rounded-2xl border-border/50 bg-background shadow-sm focus-visible:ring-1 focus-visible:ring-orange-500/50"
                disabled={isTyping}
              />
              <Button 
                type="submit" 
                size="icon" 
                disabled={!inputValue.trim() || isTyping}
                className="absolute right-1.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white h-9 w-9"
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </Card>

        {/* Right Panel: Structured Preview */}
        <Card className="lg:col-span-2 border shadow-sm bg-muted/10 relative overflow-hidden flex flex-col">
          <CardHeader className="border-b bg-background/50 px-6 py-4 flex-none">
            <CardTitle className="text-lg flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-orange-500" />
              Live Preview
            </CardTitle>
          </CardHeader>
          
          <CardContent className="p-6 space-y-6 flex-1 overflow-y-auto">
            <div className="space-y-4 relative">
               {!taskDraft.title && !taskDraft.description && (
                 <div className="absolute inset-0 flex flex-col items-center justify-center text-center opacity-50 pt-20">
                    <Sparkles className="w-12 h-12 text-muted-foreground mb-4" />
                    <p className="text-sm font-medium">Your task preview will appear here</p>
                    <p className="text-xs text-muted-foreground mt-1 max-w-[200px]">Chat with the assistant to generate the listing.</p>
                 </div>
               )}
               
               <motion.div layout className="space-y-1">
                 <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Title</h4>
                 {taskDraft.title ? (
                   <div className="text-xl font-bold">{taskDraft.title}</div>
                 ) : (
                   <div className="h-7 w-3/4 bg-muted animate-pulse rounded-md" />
                 )}
               </motion.div>

               <Separator />
               
               <motion.div layout className="space-y-2">
                 <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Description</h4>
                 {taskDraft.description ? (
                   <div className="text-sm text-foreground/80 leading-relaxed">{taskDraft.description}</div>
                 ) : (
                   <div className="space-y-1.5">
                     <div className="h-4 w-full bg-muted animate-pulse rounded-md" />
                     <div className="h-4 w-full bg-muted animate-pulse rounded-md" />
                     <div className="h-4 w-4/5 bg-muted animate-pulse rounded-md" />
                   </div>
                 )}
               </motion.div>

               <Separator />

               <div className="grid grid-cols-2 gap-4">
                 <motion.div layout className="space-y-1">
                   <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Location</h4>
                   {taskDraft.location ? (
                     <div className="text-sm font-medium">{taskDraft.location}</div>
                   ) : (
                     <div className="h-5 w-full bg-muted animate-pulse rounded-md" />
                   )}
                 </motion.div>
                 <motion.div layout className="space-y-1">
                   <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Volunteers Needed</h4>
                   {taskDraft.volunteersNeeded ? (
                     <div className="text-sm font-medium">{taskDraft.volunteersNeeded} people</div>
                   ) : (
                     <div className="h-5 w-24 bg-muted animate-pulse rounded-md" />
                   )}
                 </motion.div>
               </div>

               <Separator />

               <motion.div layout className="space-y-3">
                 <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Required Skills</h4>
                 {taskDraft.skills.length > 0 ? (
                   <div className="flex flex-wrap gap-2">
                     {taskDraft.skills.map((skill, i) => (
                       <Badge key={i} variant="secondary" className="px-3 py-1 bg-orange-500/10 text-orange-600 dark:text-orange-400 border-none font-medium transition-all hover:bg-orange-500/20">
                         {skill}
                       </Badge>
                     ))}
                   </div>
                 ) : (
                   <div className="flex gap-2">
                     <div className="h-6 w-16 bg-muted animate-pulse rounded-full" />
                     <div className="h-6 w-20 bg-muted animate-pulse rounded-full" />
                     <div className="h-6 w-14 bg-muted animate-pulse rounded-full" />
                   </div>
                 )}
               </motion.div>

            </div>
          </CardContent>
          <div className="p-4 border-t bg-muted/20">
              <div className="bg-background border rounded-lg p-3 text-xs text-muted-foreground flex items-center gap-3 shadow-sm">
                <Sparkles className="w-4 h-4 text-orange-500 shrink-0" />
                <p>AI automatically analyzes your chat to extract attributes matching volunteer profiles in your area.</p>
              </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
