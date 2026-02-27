"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SwapExerciseModal } from "@/components/swap-exercise-modal"
import { cn } from "@/lib/utils"
import type { ExerciseData } from "@/lib/exercises"
import type { EnergyLevel, MuscleGroup } from "@/types"
import { 
  ChevronLeft, 
  ChevronUp,
  ChevronDown,
  Play,
  GripVertical,
  X,
  Clock,
  Dumbbell,
  RefreshCw,
  Layers
} from "lucide-react"

interface GeneratedExercise {
  exercise: ExerciseData
  sets: number
  reps: number
}

interface WorkoutData {
  exercises: GeneratedExercise[]
  params: {
    energyLevel: EnergyLevel
    duration: number
    muscleGroups: MuscleGroup[]
  }
}

export default function WorkoutPreviewPage() {
  const router = useRouter()
  const [workout, setWorkout] = useState<WorkoutData | null>(null)
  const [exercises, setExercises] = useState<GeneratedExercise[]>([])
  const [swappingIndex, setSwappingIndex] = useState<number | null>(null)

  useEffect(() => {
    const stored = sessionStorage.getItem("generatedWorkout")
    if (stored) {
      const data = JSON.parse(stored) as WorkoutData
      setWorkout(data)
      setExercises(data.exercises)
    } else {
      router.push("/")
    }
  }, [router])

  const moveExercise = (index: number, direction: "up" | "down") => {
    const newExercises = [...exercises]
    const newIndex = direction === "up" ? index - 1 : index + 1
    
    if (newIndex < 0 || newIndex >= exercises.length) return
    
    ;[newExercises[index], newExercises[newIndex]] = [newExercises[newIndex], newExercises[index]]
    setExercises(newExercises)
  }

  const removeExercise = (index: number) => {
    setExercises(exercises.filter((_, i) => i !== index))
  }

  const swapExercise = (index: number, newExercise: ExerciseData) => {
    const newExercises = [...exercises]
    newExercises[index] = {
      exercise: newExercise,
      sets: newExercise.defaultSets,
      reps: newExercise.defaultReps
    }
    setExercises(newExercises)
    setSwappingIndex(null)
  }

  const startWorkout = () => {
    if (!workout) return
    
    sessionStorage.setItem("generatedWorkout", JSON.stringify({
      ...workout,
      exercises: exercises
    }))
    
    router.push("/workout")
  }

  if (!workout) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
      </div>
    )
  }

  const totalSets = exercises.reduce((sum, e) => sum + e.sets, 0)

  return (
    <div className="min-h-[calc(100vh-4rem)] relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-accent/[0.03] rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative max-w-2xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push("/")}
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back
          </Button>
          
          <h1 className="text-lg font-bold text-foreground">Your Workout</h1>
          
          <div className="w-20" />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <Card className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                <Dumbbell className="w-4 h-4 text-accent" />
              </div>
            </div>
            <div className="text-2xl font-bold text-foreground">{exercises.length}</div>
            <div className="text-xs text-muted-foreground">Exercises</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                <Layers className="w-4 h-4 text-accent" />
              </div>
            </div>
            <div className="text-2xl font-bold text-foreground">{totalSets}</div>
            <div className="text-xs text-muted-foreground">Total Sets</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                <Clock className="w-4 h-4 text-accent" />
              </div>
            </div>
            <div className="text-2xl font-bold text-foreground">~{workout.params.duration}</div>
            <div className="text-xs text-muted-foreground">Minutes</div>
          </Card>
        </div>

        {/* Instructions */}
        <p className="text-sm text-muted-foreground text-center mb-4">
          {"Reorder, swap, or remove exercises before starting"}
        </p>

        {/* Exercise List */}
        <div className="space-y-2 mb-6">
          {exercises.map((item, index) => (
            <Card
              key={`${item.exercise.name}-${index}`}
              className={cn(
                "p-4 animate-slide-up transition-all hover:border-border-hover",
                `stagger-${Math.min(index + 1, 8)}`
              )}
            >
              <div className="flex items-center gap-3">
                {/* Drag Handle & Order */}
                <div className="flex items-center gap-2 text-muted-foreground">
                  <GripVertical className="w-4 h-4" />
                  <span className="text-sm font-mono w-5 text-accent/60">{index + 1}</span>
                </div>

                {/* Exercise Info */}
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate text-foreground">{item.exercise.name}</div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className={cn(
                      "px-1.5 py-0.5 rounded text-xs",
                      item.exercise.difficulty === "beginner" && "bg-success/15 text-success",
                      item.exercise.difficulty === "intermediate" && "bg-warning/15 text-warning",
                      item.exercise.difficulty === "advanced" && "bg-destructive/15 text-destructive"
                    )}>
                      {item.exercise.difficulty}
                    </span>
                    <span className="text-border">|</span>
                    <span>{item.sets} x {item.reps}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-0.5">
                  <button
                    onClick={() => setSwappingIndex(index)}
                    className="p-1.5 rounded-lg text-muted-foreground hover:bg-accent/10 hover:text-accent transition-colors cursor-pointer"
                    title="Swap exercise"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => moveExercise(index, "up")}
                    disabled={index === 0}
                    className={cn(
                      "p-1.5 rounded-lg transition-colors cursor-pointer",
                      index === 0 
                        ? "text-border cursor-not-allowed" 
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <ChevronUp className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => moveExercise(index, "down")}
                    disabled={index === exercises.length - 1}
                    className={cn(
                      "p-1.5 rounded-lg transition-colors cursor-pointer",
                      index === exercises.length - 1 
                        ? "text-border cursor-not-allowed" 
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => removeExercise(index)}
                    className="p-1.5 rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {exercises.length === 0 && (
          <Card className="p-8 text-center mb-6">
            <p className="text-muted-foreground mb-4">No exercises left!</p>
            <Button
              variant="outline"
              onClick={() => router.push("/")}
            >
              Generate New Workout
            </Button>
          </Card>
        )}

        {/* Start Button */}
        {exercises.length > 0 && (
          <Button
            size="xl"
            className="w-full gap-2 text-base animate-pulse-glow"
            onClick={startWorkout}
          >
            <Play className="w-5 h-5" />
            Start Workout
          </Button>
        )}
      </div>

      {/* Swap Modal */}
      {swappingIndex !== null && exercises[swappingIndex] && (
        <SwapExerciseModal
          currentExercise={exercises[swappingIndex].exercise}
          onSwap={(newExercise) => swapExercise(swappingIndex, newExercise)}
          onClose={() => setSwappingIndex(null)}
        />
      )}
    </div>
  )
}
