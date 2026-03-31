import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type UserRole = "organizer" | "volunteer" | null

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar: string
}

export interface Task {
  id: string
  title: string
  description: string
  date: string
  time?: string
  location: string
  requiredSkills: string[]
  softSkills: string[]
  volunteersNeeded: number
  currentVolunteers: number
  isUrgent?: boolean
  organizer: {
    name: string
    avatar: string
  }
  status?: "Filling Fast" | "Needs Help" | "Almost Full" | "New"
}

// Initial mock tasks so the dashboard isn't completely empty for a new user
const INITIAL_TASKS: Task[] = [
  { 
    id: "t-1", 
    title: "Central Park Cleanup", 
    description: "Join us for our annual spring cleanup at Central Park.",
    date: "Oct 24, 2026", 
    location: "Central Park North",
    requiredSkills: ["Physical stamina", "Gardening"],
    softSkills: ["Teamwork"],
    volunteersNeeded: 20, 
    currentVolunteers: 15,
    status: "Filling Fast",
    organizer: { name: "Green Earth", avatar: "https://i.pravatar.cc/150?u=g1" }
  },
  { 
    id: "t-2", 
    title: "Senior Tech Mentoring", 
    description: "Help seniors in our community learn how to use smartphones.",
    date: "Oct 26, 2026", 
    location: "City Library",
    requiredSkills: ["Patience", "IT knowledge"],
    softSkills: ["Empathy", "Communication"],
    volunteersNeeded: 5, 
    currentVolunteers: 4,
    status: "Almost Full",
    organizer: { name: "Tech For All", avatar: "https://i.pravatar.cc/150?u=t2" }
  },
  { 
    id: "t-3", 
    title: "Food Bank Sorting", 
    description: "Urgent help needed to sort delivered canned goods.",
    date: "Oct 28, 2026", 
    location: "Downtown Soup Kitchen",
    requiredSkills: ["Physical stamina"],
    softSkills: ["Reliability"],
    volunteersNeeded: 10, 
    currentVolunteers: 2,
    status: "Needs Help", 
    isUrgent: true,
    organizer: { name: "City Helpers", avatar: "https://i.pravatar.cc/150?u=c3" }
  },
]

interface AppState {
  user: User | null
  tasks: Task[]
  
  // Actions
  login: (user: User) => void
  logout: () => void
  addTask: (task: Omit<Task, 'id' | 'currentVolunteers' | 'organizer' | 'status'>) => void
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: null,
      tasks: INITIAL_TASKS,

      login: (user) => set({ user }),
      
      logout: () => set({ user: null }),
      
      addTask: (newTaskData) => {
        const currentUser = get().user
        const newTask: Task = {
          ...newTaskData,
          id: `t-${Date.now()}`,
          currentVolunteers: 0,
          status: "New",
          organizer: {
            name: currentUser?.name || "Anonymous",
            avatar: currentUser?.avatar || "https://i.pravatar.cc/150?u=anon"
          }
        }
        set((state) => ({ tasks: [newTask, ...state.tasks] }))
      }
    }),
    {
      name: 'sun-proactive-storage',
    }
  )
)
