"use client"

import { useState } from "react"
import { useSession } from "next-auth/react"
import Link from "next/link"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { LogIn, Moon, Sun, Monitor, Check, Save, Settings2 } from "lucide-react"
import { useTheme } from "next-themes"

export default function SettingsPage() {
  const { data: session } = useSession()
  const { theme, setTheme } = useTheme()
  const [units, setUnits] = useState<"kg" | "lbs">("lbs")
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  if (!session) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8 text-center">
          <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mx-auto mb-5">
            <Settings2 className="w-7 h-7 text-accent" />
          </div>
          <h1 className="text-2xl font-bold mb-2 text-foreground">Customize Your Experience</h1>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Sign in to save your preferences and customize your workout experience.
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

  return (
    <div className="min-h-[calc(100vh-4rem)] relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-accent/[0.03] rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-1 text-foreground">Settings</h1>
          <p className="text-muted-foreground">Customize your workout experience</p>
        </div>

        <div className="space-y-6">
          {/* Profile */}
          <Card className="animate-slide-up">
            <CardHeader>
              <CardTitle>Profile</CardTitle>
              <CardDescription>Your account information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  value={session.user?.email || ""}
                  disabled
                  className="opacity-60"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  defaultValue={session.user?.name || ""}
                  placeholder="Your name"
                />
              </div>
            </CardContent>
          </Card>

          {/* Units */}
          <Card className="animate-slide-up stagger-1">
            <CardHeader>
              <CardTitle>Units</CardTitle>
              <CardDescription>Choose your preferred weight unit</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-3">
                <button
                  onClick={() => setUnits("kg")}
                  className={cn(
                    "flex-1 p-4 rounded-xl border transition-all text-center cursor-pointer",
                    units === "kg"
                      ? "border-accent bg-accent/10 shadow-[0_0_0_1px_rgba(249,115,22,0.3)]"
                      : "border-border hover:border-border-hover"
                  )}
                >
                  <div className={cn("text-2xl font-bold mb-1", units === "kg" ? "text-accent" : "text-foreground")}>kg</div>
                  <div className="text-sm text-muted-foreground">Kilograms</div>
                </button>
                <button
                  onClick={() => setUnits("lbs")}
                  className={cn(
                    "flex-1 p-4 rounded-xl border transition-all text-center cursor-pointer",
                    units === "lbs"
                      ? "border-accent bg-accent/10 shadow-[0_0_0_1px_rgba(249,115,22,0.3)]"
                      : "border-border hover:border-border-hover"
                  )}
                >
                  <div className={cn("text-2xl font-bold mb-1", units === "lbs" ? "text-accent" : "text-foreground")}>lbs</div>
                  <div className="text-sm text-muted-foreground">Pounds</div>
                </button>
              </div>
            </CardContent>
          </Card>

          {/* Theme */}
          <Card className="animate-slide-up stagger-2">
            <CardHeader>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>Choose your preferred theme</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-3">
                {[
                  { value: "light", label: "Light", icon: Sun },
                  { value: "dark", label: "Dark", icon: Moon },
                  { value: "system", label: "System", icon: Monitor },
                ].map(({ value, label, icon: Icon }) => (
                  <button
                    key={value}
                    onClick={() => setTheme(value)}
                    className={cn(
                      "flex-1 p-4 rounded-xl border transition-all text-center cursor-pointer",
                      theme === value
                        ? "border-accent bg-accent/10 shadow-[0_0_0_1px_rgba(249,115,22,0.3)]"
                        : "border-border hover:border-border-hover"
                    )}
                  >
                    <Icon className={cn("w-6 h-6 mx-auto mb-2", theme === value ? "text-accent" : "text-muted-foreground")} />
                    <div className={cn("text-sm font-medium", theme === value ? "text-accent" : "text-muted-foreground")}>{label}</div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Default Weights */}
          <Card className="animate-slide-up stagger-3">
            <CardHeader>
              <CardTitle>Default Weights</CardTitle>
              <CardDescription>Set your typical kettlebell weights by exercise type</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Light exercises</Label>
                  <select className="w-full h-11 rounded-xl border border-border bg-muted px-4 text-foreground focus:border-transparent focus:outline-none focus:ring-2 focus:ring-ring transition-all">
                    <option>8 kg / 18 lbs</option>
                    <option>12 kg / 26 lbs</option>
                    <option>16 kg / 35 lbs</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Heavy exercises</Label>
                  <select className="w-full h-11 rounded-xl border border-border bg-muted px-4 text-foreground focus:border-transparent focus:outline-none focus:ring-2 focus:ring-ring transition-all">
                    <option>16 kg / 35 lbs</option>
                    <option>20 kg / 44 lbs</option>
                    <option>24 kg / 53 lbs</option>
                    <option>28 kg / 62 lbs</option>
                    <option>32 kg / 70 lbs</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <Button
            className="w-full"
            size="lg"
            onClick={handleSave}
          >
            {saved ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Saved!
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </>
            )}
          </Button>

          {/* Danger Zone */}
          <Card className="border-destructive/20 animate-slide-up stagger-4">
            <CardHeader>
              <CardTitle className="text-destructive">Danger Zone</CardTitle>
              <CardDescription>Irreversible actions</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="destructive" className="w-full">
                Delete Account
              </Button>
              <p className="text-xs text-muted-foreground mt-2 text-center">
                This will permanently delete your account and all workout data.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
