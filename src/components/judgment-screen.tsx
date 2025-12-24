"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import type { JudgmentData } from "@/app/page"
import { AlertCircle, TrendingDown, X, Check } from "lucide-react"
import { motion } from "framer-motion"

interface JudgmentScreenProps {
  data: JudgmentData
  onNext: () => void
}

export function JudgmentScreen({ data, onNext }: JudgmentScreenProps) {
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 800),
      setTimeout(() => setPhase(2), 1600),
      setTimeout(() => setPhase(3), 2400),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-3xl w-full space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-balance">Society is Judging...</h1>
          <p className="text-lg text-muted-foreground">Your action: &quot;{data.action}&quot;</p>
        </motion.div>

        {/* Aunty Reaction */}
        {phase >= 1 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <Card className="p-6 border-primary/30 bg-card/50">
              <div className="flex items-start gap-4">
                <div className="text-5xl">👵</div>
                <div className="flex-1 space-y-2">
                  <h3 className="text-xl font-semibold text-primary">Aunty Reaction</h3>
                  <div className="bg-secondary rounded-lg p-4 relative">
                    <div className="absolute -left-2 top-4 w-4 h-4 bg-secondary rotate-45" />
                    <p className="text-lg">{data.auntyReaction}</p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Family Pressure Meter */}
        {phase >= 2 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <Card className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <TrendingDown className="w-6 h-6 text-destructive" />
                <h3 className="text-xl font-semibold">Family Pressure Meter</h3>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Chill</span>
                  <span className="text-muted-foreground">Emotional Blackmail</span>
                </div>
                <Progress value={data.familyPressure} className="h-4" indicatorClassName="bg-destructive" />
                <p className="text-right font-bold text-destructive">{data.familyPressure}%</p>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Society Verdict */}
        {phase >= 3 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <Card className="p-6 space-y-4 border-2 border-destructive bg-destructive/5">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-6 h-6 text-destructive" />
                <h3 className="text-xl font-semibold text-destructive">Society Verdict</h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  {data.verdict === "approved" ? (
                    <Check className="w-8 h-8 text-green-500" />
                  ) : (
                    <X className="w-8 h-8 text-destructive" />
                  )}
                  <div>
                    <p className="text-2xl font-bold">
                      {data.verdict === "approved" ? "Approved ✓" : "Disapproved ✗✗✗"}
                    </p>
                    <p className="text-sm text-muted-foreground">Reason: {data.reason}</p>
                  </div>
                </div>

                <div className="bg-background/50 rounded-lg p-4 border border-border">
                  <p className="text-sm font-medium text-muted-foreground mb-2">Society Damage:</p>
                  <p className="text-3xl font-bold text-destructive">{data.societyDamage}%</p>
                </div>
              </div>

              <Button className="w-full text-lg py-6 mt-4" onClick={onNext}>
                Continue to Nazar Detection
              </Button>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  )
}
