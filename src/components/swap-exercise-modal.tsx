"use client"

import { useState, useMemo } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { exercises, type ExerciseData } from "@/lib/exercises"
import { 
  X, 
  Search, 
  ArrowRight,
  Dumbbell,
  Check
} from "lucide-react"

interface SwapExerciseModalProps {
  currentExercise: ExerciseData
  onSwap: (newExercise: ExerciseData) => void
  onClose: () => void
}

export function SwapExerciseModal({ 
  currentExercise, 
  onSwap, 
  onClose 
}: SwapExerciseModalProps) {
  const [search, setSearch] = useState("")
  const [selectedExercise, setSelectedExercise] = useState<ExerciseData | null>(null)

  const alternatives = useMemo(() => {
    const muscleGroup = currentExercise.muscleGroup
    
    return exercises.filter(e => {
      const sameMuscleGroup = e.muscleGroup === muscleGroup
      const notCurrent = e.name !== currentExercise.name
      const matchesSearch = search === "" || 
        e.name.toLowerCase().includes(search.toLowerCase()) ||
        e.description.toLowerCase().includes(search.toLowerCase())
      
      return sameMuscleGroup && notCurrent && matchesSearch
    })
  }, [currentExercise, search])

  const relatedExercises = useMemo(() => {
    if (search === "") return []
    
    return exercises.filter(e => {
      const hasAsSecondary = e.secondaryMuscles?.includes(currentExercise.muscleGroup)
      const notCurrent = e.name !== currentExercise.name
      const notAlternative = e.muscleGroup !== currentExercise.muscleGroup
      const matchesSearch = e.name.toLowerCase().includes(search.toLowerCase()) ||
        e.description.toLowerCase().includes(search.toLowerCase())
      
      return hasAsSecondary && notCurrent && notAlternative && matchesSearch
    })
  }, [currentExercise, search])

  const handleConfirmSwap = () => {
    if (selectedExercise) {
      onSwap(selectedExercise)
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-lg max-h-[80vh] flex flex-col bg-card rounded-2xl border border-border overflow-hidden animate-scale-in shadow-2xl">
        {/* Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-foreground">Swap Exercise</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          {/* Current Exercise */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
            <span>Replacing:</span>
            <span className="px-2 py-1 rounded-lg bg-muted border border-border text-foreground font-medium text-xs">
              {currentExercise.name}
            </span>
          </div>
          
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search alternatives..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
              autoFocus
            />
          </div>
        </div>

        {/* Alternatives List */}
        <div className="flex-1 overflow-y-auto p-4">
          {alternatives.length === 0 && relatedExercises.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No alternatives found</p>
              <p className="text-sm mt-1">Try a different search term</p>
            </div>
          ) : (
            <div className="space-y-4">
              {alternatives.length > 0 && (
                <div>
                  <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-2">
                    Same Muscle Group ({alternatives.length})
                  </h3>
                  <div className="space-y-2">
                    {alternatives.map(exercise => (
                      <ExerciseOption
                        key={exercise.name}
                        exercise={exercise}
                        isSelected={selectedExercise?.name === exercise.name}
                        onSelect={() => setSelectedExercise(exercise)}
                      />
                    ))}
                  </div>
                </div>
              )}
              
              {relatedExercises.length > 0 && (
                <div>
                  <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-2">
                    Also Works {currentExercise.muscleGroup} ({relatedExercises.length})
                  </h3>
                  <div className="space-y-2">
                    {relatedExercises.map(exercise => (
                      <ExerciseOption
                        key={exercise.name}
                        exercise={exercise}
                        isSelected={selectedExercise?.name === exercise.name}
                        onSelect={() => setSelectedExercise(exercise)}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border bg-card">
          {selectedExercise ? (
            <div className="flex items-center gap-3">
              <div className="flex-1 flex items-center gap-2 text-sm min-w-0">
                <span className="text-muted-foreground truncate">{currentExercise.name}</span>
                <ArrowRight className="w-4 h-4 text-accent shrink-0" />
                <span className="text-foreground font-medium truncate">{selectedExercise.name}</span>
              </div>
              <Button onClick={handleConfirmSwap} className="shrink-0">
                <Check className="w-4 h-4 mr-1" />
                Confirm
              </Button>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground text-center">
              Select an exercise to swap
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

function ExerciseOption({ 
  exercise, 
  isSelected, 
  onSelect 
}: { 
  exercise: ExerciseData
  isSelected: boolean
  onSelect: () => void 
}) {
  return (
    <button
      onClick={onSelect}
      className={cn(
        "w-full p-3 rounded-xl text-left transition-all cursor-pointer",
        isSelected
          ? "bg-accent/10 ring-1 ring-accent"
          : "bg-muted/50 hover:bg-muted border border-transparent hover:border-border"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-medium truncate text-foreground">{exercise.name}</span>
            <span className={cn(
              "px-1.5 py-0.5 rounded text-xs shrink-0",
              exercise.difficulty === "beginner" && "bg-success/15 text-success",
              exercise.difficulty === "intermediate" && "bg-warning/15 text-warning",
              exercise.difficulty === "advanced" && "bg-destructive/15 text-destructive"
            )}>
              {exercise.difficulty}
            </span>
          </div>
          <p className="text-xs text-muted-foreground line-clamp-1">{exercise.description}</p>
          <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Dumbbell className="w-3 h-3" />
              {exercise.equipment}
            </span>
            <span className="text-border">|</span>
            <span>{exercise.defaultSets} x {exercise.defaultReps}</span>
          </div>
        </div>
        {isSelected && (
          <div className="shrink-0 w-5 h-5 rounded-full bg-accent flex items-center justify-center">
            <Check className="w-3 h-3 text-accent-foreground" />
          </div>
        )}
      </div>
    </button>
  )
}
