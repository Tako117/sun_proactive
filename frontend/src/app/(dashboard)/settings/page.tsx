"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ThemeToggle } from "@/components/theme-toggle"

export default function SettingsPage() {
  return (
    <div className="space-y-8 pb-10 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-1 text-sm">Manage your account settings and preferences.</p>
      </div>

      <div className="space-y-6 flex flex-col pt-4">
        <Card className="border-none shadow-sm bg-card/50">
          <CardHeader>
             <CardTitle className="text-xl">Profile</CardTitle>
             <CardDescription>Update your personal information and public profile details.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
             <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                   <Label htmlFor="firstName">First Name</Label>
                   <Input id="firstName" defaultValue="Alex" className="bg-background"/>
                </div>
                <div className="space-y-2">
                   <Label htmlFor="lastName">Last Name</Label>
                   <Input id="lastName" defaultValue="Chen" className="bg-background" />
                </div>
             </div>
             <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <Input id="email" type="email" defaultValue="alex@example.com" className="bg-background" />
             </div>
             <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <textarea id="bio" rows={4} className="w-full flex rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" defaultValue="Passionate about urban farming, education, and organizing community cleanups." />
             </div>
             <Button className="font-semibold bg-foreground text-background">Save Changes</Button>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-card/50 mt-6">
          <CardHeader>
             <CardTitle className="text-xl">Appearance</CardTitle>
             <CardDescription>Customize the look and feel of your dashboard.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base font-semibold block mb-1">Theme</Label>
                 <span className="text-sm text-muted-foreground">Select your preferred color theme.</span>
              </div>
              <ThemeToggle />
            </div>
             <Separator />
            <div className="flex items-center justify-between">
               <div>
                  <Label className="text-base font-semibold block mb-1">AI Match Notifications</Label>
                  <span className="text-sm text-muted-foreground">Receive email alerts when a new task matches your profile.</span>
               </div>
               <div className="flex items-center h-5">
                   <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-gray-300 text-orange-600 focus:ring-orange-600" />
               </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
