"use client"

import { useState } from "react"
import { useSession } from "next-auth/react"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Calendar, Dumbbell, Clock, TrendingUp, LogIn } from "lucide-react"

const mockWorkouts = [
  {
    id: "1",
    date: new Date(2026, 0, 3),
    duration: 35,
    muscleGroups: ["back", "biceps"],
    exerciseCount: 6,
    totalSets: 18,
    totalReps: 180,
  },
  {
    id: "2", 
    date: new Date(2026, 0, 1),
    duration: 45,
    muscleGroups: ["chest", "triceps", "shoulders"],
    exerciseCount: 8,
    totalSets: 24,
    totalReps: 240,
  },
  {
    id: "3",
    date: new Date(2025, 11, 30),
    duration: 30,
    muscleGroups: ["glutes", "flexibility"],
    exerciseCount: 5,
    totalSets: 15,
    totalReps: 150,
  },
]

const muscleGroupColors: Record<string, string> = {
  back: "bg-blue-500/15 text-blue-400",
  biceps: "bg-purple-500/15 text-purple-400",
  chest: "bg-red-500/15 text-red-400",
  triceps: "bg-orange-500/15 text-orange-400",
  glutes: "bg-pink-500/15 text-pink-400",
  shoulders: "bg-cyan-500/15 text-cyan-400",
  flexibility: "bg-emerald-500/15 text-emerald-400",
  mobility: "bg-accent/15 text-accent",
}

export default function HistoryPage() {
  const { data: session } = useSession()
  const [view, setView] = useState<"list" | "calendar">("list")

  if (!session) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8 text-center">
          <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mx-auto mb-5">
            <TrendingUp className="w-7 h-7 text-accent" />
          </div>
          <h1 className="text-2xl font-bold mb-2 text-foreground">Track Your Progress</h1>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Sign in to save your workouts and track your progress over time.
          </p>
          <Button asChild>
            <Link href="/login">
              <LogIn className="w-4 h-4 mr-2" />
              Sign In
            </Link>
          </Button>
        </Card>
      </div>
    )
  }

  const thisWeekWorkouts = mockWorkouts.filter(w => {
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    return w.date >= weekAgo
  })

  const totalWorkouts = mockWorkouts.length
  const totalMinutes = mockWorkouts.reduce((sum, w) => sum + w.duration, 0)
  const avgDuration = totalWorkouts > 0 ? Math.round(totalMinutes / totalWorkouts) : 0

  return (
    <div className="min-h-[calc(100vh-4rem)] relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-accent/[0.03] rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-1 text-foreground">Workout History</h1>
            <p className="text-muted-foreground">Track your kettlebell journey</p>
          </div>
          <div className="flex gap-0.5 p-0.5 bg-muted rounded-lg border border-border">
            <button
              onClick={() => setView("list")}
              className={cn(
                "px-3 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer",
                view === "list" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              List
            </button>
            <button
              onClick={() => setView("calendar")}
              className={cn(
                "px-3 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer",
                view === "calendar" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              Calendar
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                <Dumbbell className="w-5 h-5 text-accent" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">{totalWorkouts}</div>
                <div className="text-xs text-muted-foreground">Total Workouts</div>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">{thisWeekWorkouts.length}</div>
                <div className="text-xs text-muted-foreground">This Week</div>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <Clock className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">{avgDuration}</div>
                <div className="text-xs text-muted-foreground">Avg Duration (min)</div>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">{totalMinutes}</div>
                <div className="text-xs text-muted-foreground">Total Minutes</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Workout List */}
        {view === "list" && (
          <div className="space-y-3">
            {mockWorkouts.length === 0 ? (
              <Card className="p-8 text-center">
                <Dumbbell className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
                <h2 className="text-xl font-semibold mb-2 text-foreground">No workouts yet</h2>
                <p className="text-muted-foreground mb-4">Complete your first workout to start tracking!</p>
                <Button asChild>
                  <Link href="/">Start Workout</Link>
                </Button>
              </Card>
            ) : (
              mockWorkouts.map((workout, index) => (
                <Card 
                  key={workout.id} 
                  className={cn(
                    "p-4 hover:border-border-hover transition-colors cursor-pointer animate-slide-up",
                    `stagger-${index + 1}`
                  )}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-base font-semibold text-foreground">
                          {workout.date.toLocaleDateString("en-US", { 
                            weekday: "short",
                            month: "short", 
                            day: "numeric" 
                          })}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {workout.duration} min
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {workout.muscleGroups.map(group => (
                          <span
                            key={group}
                            className={cn(
                              "px-2 py-0.5 rounded-lg text-xs font-medium capitalize",
                              muscleGroupColors[group] || "bg-muted text-muted-foreground"
                            )}
                          >
                            {group}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-6 text-center">
                      <div>
                        <div className="text-xl font-bold text-accent">{workout.exerciseCount}</div>
                        <div className="text-xs text-muted-foreground">Exercises</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-foreground">{workout.totalSets}</div>
                        <div className="text-xs text-muted-foreground">Sets</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-foreground">{workout.totalReps}</div>
                        <div className="text-xs text-muted-foreground">Reps</div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        )}

        {/* Calendar View */}
        {view === "calendar" && (
          <Card className="p-8">
            <div className="text-center text-muted-foreground">
              <Calendar className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-foreground font-medium">Calendar view coming soon!</p>
              <p className="text-sm mt-2">Track your workout consistency at a glance.</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
