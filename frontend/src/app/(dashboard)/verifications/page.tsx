"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShieldCheck, Calendar, MapPin, CheckCircle2 } from "lucide-react"

export default function VerificationsPage() {
  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI Proof Verifications</h1>
        <p className="text-muted-foreground mt-1 text-sm max-w-2xl">
          Review the status of your task completions. Our visual AI engine analyzes uploaded photos to automatically verify your hours and impact.
        </p>
      </div>

      <div className="grid gap-6">
        <Card className="border-none shadow-sm bg-card/50">
          <CardHeader>
            <CardTitle className="text-xl">Recent Verifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-xl border border-green-500/20 bg-green-500/5 hover:bg-green-500/10 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center border border-green-500/20 shrink-0">
                  <ShieldCheck className="w-6 h-6 text-green-600 dark:text-green-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                    Central Park Cleanup
                    <Badge variant="outline" className="text-green-600 bg-green-500/10 border-green-500/20">Verified</Badge>
                  </h3>
                  <div className="flex flex-wrap text-sm text-muted-foreground gap-3 mt-1.5 font-medium">
                     <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> Oct 24, 2026</span>
                     <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Central Park North, NYC</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto mt-4 md:mt-0 pt-4 md:pt-0 border-t border-green-500/10 md:border-t-0 md:pl-6 md:border-l">
                <div className="flex flex-col min-w-24">
                  <span className="text-xs text-muted-foreground font-medium mb-1 uppercase tracking-wider">Hours Logged</span>
                  <span className="text-xl font-bold text-green-600 dark:text-green-400 flex items-center gap-1">4.0 <CheckCircle2 className="w-4 h-4"/></span>
                </div>
              </div>
            </div>

            {/* Empty State visual */}
            <div className="flex flex-col items-center justify-center p-8 rounded-xl border border-dashed text-center">
              <ShieldCheck className="w-10 h-10 text-muted-foreground/30 mb-3" />
              <p className="font-medium text-foreground">No more verifications pending.</p>
              <p className="text-sm text-muted-foreground mt-1 max-w-sm">When you complete a task and upload a photo, the AI verification result will appear here.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
