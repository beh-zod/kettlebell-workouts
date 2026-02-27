"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { MUSCLE_GROUPS, ENERGY_LEVELS, DURATION_OPTIONS, type MuscleGroup, type EnergyLevel } from "@/types"
import { generateWorkout } from "@/lib/workout-generator"
import { Sparkles, Clock, Zap, ChevronRight, Flame, Battery, Sun } from "lucide-react"

const energyIcons = {
  low: Battery,
  medium: Sun,
  high: Flame,
}

export default function HomePage() {
  const router = useRouter()
  const [energyLevel, setEnergyLevel] = useState<EnergyLevel>("medium")
  const [duration, setDuration] = useState<number>(30)
  const [selectedMuscles, setSelectedMuscles] = useState<MuscleGroup[]>([])
  const [isGenerating, setIsGenerating] = useState(false)

  const toggleMuscle = (muscle: MuscleGroup) => {
    setSelectedMuscles(prev =>
      prev.includes(muscle)
        ? prev.filter(m => m !== muscle)
        : [...prev, muscle]
    )
  }

  const handleGenerate = async () => {
    if (selectedMuscles.length === 0) return
    
    setIsGenerating(true)
    
    const workout = generateWorkout({
      muscleGroups: selectedMuscles,
      energyLevel,
      duration,
    })
    
    sessionStorage.setItem("generatedWorkout", JSON.stringify({
      exercises: workout,
      params: { energyLevel, duration, muscleGroups: selectedMuscles }
    }))
    
    await new Promise(resolve => setTimeout(resolve, 500))
    
    router.push("/workout/preview")
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] relative">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/[0.03] rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative max-w-2xl mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-medium mb-4">
            <Sparkles className="w-3 h-3" />
            Smart Workout Generator
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3 text-foreground text-balance">
            {"Today's Workout"}
          </h1>
          <p className="text-muted-foreground text-lg">
            Customize your kettlebell session
          </p>
        </div>

        {/* Energy Level */}
        <Card className="p-6 mb-4 animate-slide-up">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
              <Zap className="w-4 h-4 text-accent" />
            </div>
            <h2 className="text-base font-semibold text-foreground">Energy Level</h2>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {ENERGY_LEVELS.map((level) => {
              const Icon = energyIcons[level.id]
              return (
                <button
                  key={level.id}
                  onClick={() => setEnergyLevel(level.id)}
                  className={cn(
                    "flex flex-col items-center gap-2 p-4 rounded-xl border transition-all cursor-pointer",
                    energyLevel === level.id
                      ? "border-accent bg-accent/10 text-accent shadow-[0_0_0_1px_rgba(249,115,22,0.3)]"
                      : "border-border hover:border-border-hover text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium text-sm">{level.label}</span>
                  <span className="text-xs opacity-60 text-center hidden sm:block leading-relaxed">
                    {level.description}
                  </span>
                </button>
              )
            })}
          </div>
        </Card>

        {/* Duration */}
        <Card className="p-6 mb-4 animate-slide-up stagger-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
              <Clock className="w-4 h-4 text-accent" />
            </div>
            <h2 className="text-base font-semibold text-foreground">Duration</h2>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {DURATION_OPTIONS.map((mins) => (
              <button
                key={mins}
                onClick={() => setDuration(mins)}
                className={cn(
                  "flex flex-col items-center gap-1 p-4 rounded-xl border transition-all cursor-pointer",
                  duration === mins
                    ? "border-accent bg-accent/10 text-accent shadow-[0_0_0_1px_rgba(249,115,22,0.3)]"
                    : "border-border hover:border-border-hover text-muted-foreground hover:text-foreground"
                )}
              >
                <span className="text-xl font-bold">{mins}</span>
                <span className="text-xs opacity-60">min</span>
              </button>
            ))}
          </div>
        </Card>

        {/* Muscle Groups */}
        <Card className="p-6 mb-8 animate-slide-up stagger-2">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                <span className="text-sm" aria-hidden="true">&#x1F4AA;</span>
              </div>
              <h2 className="text-base font-semibold text-foreground">Target Muscles</h2>
            </div>
            {selectedMuscles.length > 0 && (
              <button
                onClick={() => setSelectedMuscles([])}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded-md hover:bg-muted cursor-pointer"
              >
                Clear all
              </button>
            )}
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {MUSCLE_GROUPS.map((muscle) => (
              <button
                key={muscle.id}
                onClick={() => toggleMuscle(muscle.id)}
                className={cn(
                  "flex items-center gap-1.5 sm:gap-2 p-2.5 sm:p-3 rounded-xl border transition-all text-left min-w-0 cursor-pointer",
                  selectedMuscles.includes(muscle.id)
                    ? "border-accent bg-accent/10 text-accent shadow-[0_0_0_1px_rgba(249,115,22,0.3)]"
                    : "border-border hover:border-border-hover text-muted-foreground hover:text-foreground"
                )}
              >
                <span className="text-base sm:text-lg flex-shrink-0" aria-hidden="true">{muscle.icon}</span>
                <span className="text-xs sm:text-sm font-medium truncate">{muscle.label}</span>
              </button>
            ))}
          </div>
        </Card>

        {/* Generate Button */}
        <div className="animate-slide-up stagger-3">
          <Button
            size="xl"
            className={cn(
              "w-full gap-2 text-base",
              selectedMuscles.length > 0 && "animate-pulse-glow"
            )}
            disabled={selectedMuscles.length === 0 || isGenerating}
            onClick={handleGenerate}
          >
            {isGenerating ? (
              <>
                <div className="w-5 h-5 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Generate Workout
                <ChevronRight className="w-5 h-5" />
              </>
            )}
          </Button>
          
          {selectedMuscles.length === 0 && (
            <p className="text-center text-muted-foreground text-sm mt-3">
              Select at least one muscle group to continue
            </p>
          )}
        </div>

        {/* Quick Stats */}
        {selectedMuscles.length > 0 && (
          <div className="mt-6 flex items-center justify-center gap-6 text-sm text-muted-foreground animate-fade-in">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{duration} min workout</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-border" />
            <div className="flex items-center gap-2">
              <span>{selectedMuscles.length} muscle group{selectedMuscles.length !== 1 ? "s" : ""}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
