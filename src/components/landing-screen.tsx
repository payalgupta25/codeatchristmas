"use client"

import { Button } from "@/components/ui/button"
import { Eye, MessageCircle, Sparkles } from "lucide-react"

interface LandingScreenProps {
  onStart: () => void
}

export function LandingScreen({ onStart }: LandingScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 text-6xl">👁️</div>
        <div className="absolute top-20 right-20 text-5xl">🗣️</div>
        <div className="absolute bottom-20 left-20 text-5xl">🧿</div>
        <div className="absolute bottom-10 right-10 text-6xl">👵</div>
      </div>

      <div className="max-w-2xl w-full space-y-8 relative z-10">
        {/* Title */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Eye className="w-8 h-8 text-primary" />
            <Sparkles className="w-6 h-6 text-accent" />
            <MessageCircle className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-balance">
            <span className="text-primary">Log Kya</span>
            <br />
            <span className="text-foreground">Kahenge?</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground text-pretty">
            Test Your Life Decision Against Society&apos;s Judgment
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-card border border-border rounded-lg p-6 text-center space-y-2">
            <div className="text-3xl">🗣️</div>
            <h3 className="font-semibold text-card-foreground">Society Judges</h3>
            <p className="text-sm text-muted-foreground">Aunty reactions & family pressure</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6 text-center space-y-2">
            <div className="text-3xl">🧿</div>
            <h3 className="font-semibold text-card-foreground">Nazar Attacks</h3>
            <p className="text-sm text-muted-foreground">Evil eye detects your success</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6 text-center space-y-2">
            <div className="text-3xl">🍋</div>
            <h3 className="font-semibold text-card-foreground">Perform Rituals</h3>
            <p className="text-sm text-muted-foreground">Rotate lemons to survive</p>
          </div>
        </div>

        {/* Warning */}
        <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4 text-center">
          <p className="text-sm text-destructive-foreground font-medium">
            ⚠️ Warning: Society forgives nothing. Proceed at your own risk.
          </p>
        </div>

        {/* CTA */}
        <div className="flex justify-center">
          <Button size="lg" className="text-lg px-8 py-6" onClick={onStart}>
            Test Your Decision
          </Button>
        </div>

        {/* Disclaimer */}
        <p className="text-center text-xs text-muted-foreground">
          A satirical commentary on societal judgment and cultural superstitions
        </p>
      </div>
    </div>
  )
}
