"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { JudgmentData } from "@/app/page"
import { Eye, AlertTriangle, Shield } from "lucide-react"
import { motion } from "framer-motion"

interface NazarScreenProps {
  data: JudgmentData
  onIgnore: () => void
  onRitual: () => void
}

export function NazarScreen({ data, onIgnore, onRitual }: NazarScreenProps) {
  const [phase, setPhase] = useState(0)
  const [floatingEyes, setFloatingEyes] = useState<{ id: number; x: number; y: number; delay: number }[]>([])

  useEffect(() => {
    // Generate floating evil eyes
    const eyes = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2,
    }))
    setFloatingEyes(eyes)

    const timer = setTimeout(() => setPhase(1), 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-background">
      {/* Dark overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        className="absolute inset-0 bg-gradient-to-b from-destructive/20 to-primary/20"
      />

      {/* Floating evil eyes */}
      {floatingEyes.map((eye) => (
        <motion.div
          key={eye.id}
          className="absolute text-4xl opacity-20"
          style={{ left: `${eye.x}%`, top: `${eye.y}%` }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 3,
            delay: eye.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          👁️
        </motion.div>
      ))}

      <div className="max-w-3xl w-full space-y-6 relative z-10">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="flex justify-center"
          >
            <Eye className="w-16 h-16 text-primary" />
          </motion.div>
          <h1 className="text-4xl font-bold text-destructive text-balance">Nazar Detected!</h1>
          <p className="text-lg text-muted-foreground">The evil eye has found you...</p>
        </motion.div>

        {/* Nazar Detection Card */}
        {phase >= 1 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <Card className="p-6 space-y-6 border-2 border-primary/50 bg-card/90 backdrop-blur">
              {/* Nazar Risk */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-6 h-6 text-primary" />
                  <h3 className="text-xl font-semibold">Nazar Risk Assessment</h3>
                </div>
                <div className="bg-secondary/50 rounded-lg p-6 text-center space-y-2">
                  <p className="text-sm text-muted-foreground">Risk Level</p>
                  <p className="text-5xl font-bold text-primary">{data.nazarRisk}%</p>
                  <p className="text-xs text-muted-foreground">
                    {data.nazarRisk > 80 ? "CRITICAL" : data.nazarRisk > 60 ? "HIGH" : "MODERATE"}
                  </p>
                </div>
              </div>

              {/* Nazar Source */}
              <div className="bg-background/50 rounded-lg p-4 border border-border space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Likely Nazar Source:</p>
                <p className="text-lg font-bold text-foreground">{data.nazarSource}</p>
                {data.nazarSource.includes("most dangerous") && (
                  <p className="text-xs text-destructive">⚠️ Extreme caution advised</p>
                )}
              </div>

              {/* Warning Message */}
              <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4">
                <p className="text-sm text-destructive-foreground text-center">
                  Your success has attracted the evil eye. Take action immediately.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4">
                <h3 className="text-lg font-semibold text-center">Choose Your Fate</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button
                    variant="outline"
                    size="lg"
                    className="h-auto py-6 flex flex-col items-center gap-2 bg-transparent"
                    onClick={onIgnore}
                  >
                    <span className="text-2xl">😈</span>
                    <div className="text-center">
                      <p className="font-semibold">Ignore Nazar</p>
                      <p className="text-xs text-muted-foreground">&quot;I don&apos;t believe in this&quot;</p>
                    </div>
                  </Button>
                  <Button size="lg" className="h-auto py-6 flex flex-col items-center gap-2" onClick={onRitual}>
                    <Shield className="w-6 h-6" />
                    <div className="text-center">
                      <p className="font-semibold">Perform Ritual</p>
                      <p className="text-xs">Protect yourself now</p>
                    </div>
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  )
}
