"use client"

import { useState, useMemo } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { exercises, type ExerciseData } from "@/lib/exercises"
import { MUSCLE_GROUPS, type MuscleGroup } from "@/types"
import { 
  Search, 
  ChevronDown, 
  ChevronUp,
  Dumbbell,
  Info,
  BookOpen
} from "lucide-react"

export default function LibraryPage() {
  const [search, setSearch] = useState("")
  const [selectedMuscleGroup, setSelectedMuscleGroup] = useState<MuscleGroup | "all">("all")
  const [expandedExercise, setExpandedExercise] = useState<string | null>(null)

  const filteredExercises = useMemo(() => {
    return exercises.filter(exercise => {
      const matchesSearch = search === "" || 
        exercise.name.toLowerCase().includes(search.toLowerCase()) ||
        exercise.description.toLowerCase().includes(search.toLowerCase())
      
      const matchesMuscleGroup = selectedMuscleGroup === "all" || 
        exercise.muscleGroup === selectedMuscleGroup ||
        exercise.secondaryMuscles?.includes(selectedMuscleGroup)
      
      return matchesSearch && matchesMuscleGroup
    })
  }, [search, selectedMuscleGroup])

  const groupedExercises = useMemo(() => {
    if (selectedMuscleGroup !== "all") return null
    
    const groups: Record<MuscleGroup, ExerciseData[]> = {} as Record<MuscleGroup, ExerciseData[]>
    
    MUSCLE_GROUPS.forEach(mg => {
      groups[mg.id] = filteredExercises.filter(e => e.muscleGroup === mg.id)
    })
    
    return groups
  }, [filteredExercises, selectedMuscleGroup])

  const toggleExpand = (name: string) => {
    setExpandedExercise(expandedExercise === name ? null : name)
  }

  const ExerciseCard = ({ exercise, index }: { exercise: ExerciseData; index: number }) => {
    const isExpanded = expandedExercise === exercise.name
    
    return (
      <Card
        className={cn(
          "overflow-hidden transition-all duration-200 animate-slide-up",
          `stagger-${Math.min((index % 8) + 1, 8)}`,
          isExpanded && "ring-1 ring-accent/40"
        )}
      >
        <button
          onClick={() => toggleExpand(exercise.name)}
          className="w-full p-4 text-left cursor-pointer"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold truncate text-foreground">{exercise.name}</h3>
                <span className={cn(
                  "px-1.5 py-0.5 rounded text-xs shrink-0 font-medium",
                  exercise.difficulty === "beginner" && "bg-success/15 text-success",
                  exercise.difficulty === "intermediate" && "bg-warning/15 text-warning",
                  exercise.difficulty === "advanced" && "bg-destructive/15 text-destructive"
                )}>
                  {exercise.difficulty}
                </span>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">{exercise.description}</p>
              <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Dumbbell className="w-3 h-3" />
                  {exercise.equipment}
                </span>
                <span className="text-border">|</span>
                <span>{exercise.defaultSets} x {exercise.defaultReps} reps</span>
              </div>
            </div>
            <div className="shrink-0 text-muted-foreground">
              {isExpanded ? (
                <ChevronUp className="w-5 h-5" />
              ) : (
                <ChevronDown className="w-5 h-5" />
              )}
            </div>
          </div>
        </button>
        
        {isExpanded && (
          <div className="px-4 pb-4 border-t border-border pt-4 animate-slide-up">
            {exercise.secondaryMuscles && exercise.secondaryMuscles.length > 0 && (
              <div className="mb-4">
                <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-2">
                  Also Works
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {exercise.secondaryMuscles.map(muscle => (
                    <span 
                      key={muscle}
                      className="px-2 py-1 rounded-lg text-xs bg-muted border border-border text-foreground/70 capitalize"
                    >
                      {muscle}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            <div className="mb-4">
              <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-2">
                Instructions
              </h4>
              <ol className="space-y-2">
                {exercise.instructions.map((step, i) => (
                  <li key={i} className="flex gap-2 text-sm text-foreground/80">
                    <span className="shrink-0 w-5 h-5 rounded-full bg-accent/10 text-accent text-xs flex items-center justify-center font-medium">
                      {i + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            
            {exercise.tips && exercise.tips.length > 0 && (
              <div>
                <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-2 flex items-center gap-1">
                  <Info className="w-3 h-3" />
                  Tips
                </h4>
                <ul className="space-y-1">
                  {exercise.tips.map((tip, i) => (
                    <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                      <span className="text-accent">&#x2022;</span>
                      <span className="leading-relaxed">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </Card>
    )
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-accent/[0.03] rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative max-w-4xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-medium mb-3">
            <BookOpen className="w-3 h-3" />
            {exercises.length} exercises
          </div>
          <h1 className="text-2xl font-bold mb-2 text-foreground">Exercise Library</h1>
          <p className="text-muted-foreground">
            Master every kettlebell movement
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search exercises..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Muscle Group Tabs */}
        <div className="flex overflow-x-auto gap-2 pb-4 mb-6 scrollbar-hide">
          <button
            onClick={() => setSelectedMuscleGroup("all")}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all cursor-pointer",
              selectedMuscleGroup === "all"
                ? "bg-accent text-accent-foreground shadow-[0_1px_4px_rgba(249,115,22,0.3)]"
                : "bg-muted border border-border text-muted-foreground hover:text-foreground hover:border-border-hover"
            )}
          >
            All ({exercises.length})
          </button>
          {MUSCLE_GROUPS.map(mg => {
            const count = exercises.filter(e => e.muscleGroup === mg.id).length
            return (
              <button
                key={mg.id}
                onClick={() => setSelectedMuscleGroup(mg.id)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer",
                  selectedMuscleGroup === mg.id
                    ? "bg-accent text-accent-foreground shadow-[0_1px_4px_rgba(249,115,22,0.3)]"
                    : "bg-muted border border-border text-muted-foreground hover:text-foreground hover:border-border-hover"
                )}
              >
                <span aria-hidden="true">{mg.icon}</span>
                <span>{mg.label}</span>
                <span className="opacity-60">({count})</span>
              </button>
            )
          })}
        </div>

        {/* Results Count */}
        {search && (
          <p className="text-sm text-muted-foreground mb-4">
            Found {filteredExercises.length} exercise{filteredExercises.length !== 1 ? "s" : ""}
          </p>
        )}

        {/* Exercise List */}
        {selectedMuscleGroup === "all" && !search ? (
          <div className="space-y-8">
            {MUSCLE_GROUPS.map(mg => {
              const groupExercises = groupedExercises?.[mg.id] || []
              if (groupExercises.length === 0) return null
              
              return (
                <div key={mg.id}>
                  <h2 className="text-lg font-semibold mb-3 flex items-center gap-2 text-foreground">
                    <span aria-hidden="true">{mg.icon}</span>
                    <span>{mg.label}</span>
                    <span className="text-sm text-muted-foreground font-normal">
                      ({groupExercises.length})
                    </span>
                  </h2>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {groupExercises.map((exercise, index) => (
                      <ExerciseCard 
                        key={exercise.name} 
                        exercise={exercise} 
                        index={index}
                      />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {filteredExercises.map((exercise, index) => (
              <ExerciseCard 
                key={exercise.name} 
                exercise={exercise} 
                index={index}
              />
            ))}
          </div>
        )}

        {/* Empty State */}
        {filteredExercises.length === 0 && (
          <Card className="p-8 text-center">
            <Search className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-foreground mb-1 font-medium">No exercises found</p>
            <p className="text-sm text-muted-foreground">
              Try a different search term or muscle group
            </p>
          </Card>
        )}
      </div>
    </div>
  )
}
