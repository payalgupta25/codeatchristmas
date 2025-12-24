"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { JudgmentData } from "@/app/page"
import { motion } from "framer-motion"
import { Share2, RotateCcw, TrendingDown, Eye, Heart } from "lucide-react"

interface ResultScreenProps {
  data: JudgmentData
  onRestart: () => void
}

export function ResultScreen({ data, onRestart }: ResultScreenProps) {
  const handleShare = () => {
    const text = `I tested "${data.action}" on Log Kya Kahenge!\n\nSociety Damage: ${data.societyDamage}%\nNazar Damage: ${data.nazarDamage}%\nSurvival Chance: ${data.survivalChance}%\n\n${data.finalMessage}`

    if (navigator.share) {
      navigator.share({
        title: "Log Kya Kahenge - My Results",
        text,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(text)
      alert("Results copied to clipboard!")
    }
  }

  const getSurvivalColor = (chance: number) => {
    if (chance <= 20) return "text-destructive"
    if (chance <= 50) return "text-accent"
    return "text-green-500"
  }

  const getSurvivalMessage = (chance: number) => {
    if (chance <= 10) return "Absolutely doomed"
    if (chance <= 25) return "Barely hanging on"
    if (chance <= 50) return "Questionable odds"
    if (chance <= 75) return "Could be worse"
    return "Somehow survived"
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-3xl w-full space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.8 }}
            className="text-7xl"
          >
            {data.survivalChance > 50 ? "😅" : "💀"}
          </motion.div>
          <h1 className="text-4xl font-bold text-balance">Survival Report</h1>
          <p className="text-lg text-muted-foreground">Your action: &quot;{data.action}&quot;</p>
        </motion.div>

        {/* Results Card */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
          <Card className="p-8 space-y-6">
            {/* Damage Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-secondary/50 rounded-lg p-6 text-center space-y-2">
                <TrendingDown className="w-6 h-6 text-destructive mx-auto" />
                <p className="text-sm text-muted-foreground">Society Damage</p>
                <p className="text-4xl font-bold text-destructive">{data.societyDamage}%</p>
              </div>

              <div className="bg-secondary/50 rounded-lg p-6 text-center space-y-2">
                <Eye className="w-6 h-6 text-primary mx-auto" />
                <p className="text-sm text-muted-foreground">Nazar Damage</p>
                <p className="text-4xl font-bold text-primary">{data.nazarDamage}%</p>
              </div>

              <div className="bg-secondary/50 rounded-lg p-6 text-center space-y-2">
                <Heart className="w-6 h-6 text-accent mx-auto" />
                <p className="text-sm text-muted-foreground">Survival Chance</p>
                <p className={`text-4xl font-bold ${getSurvivalColor(data.survivalChance)}`}>{data.survivalChance}%</p>
              </div>
            </div>

            {/* Survival Message */}
            <div className="bg-background/50 border border-border rounded-lg p-6 space-y-3">
              <div className="flex items-center gap-2 justify-center">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <p className="text-sm font-medium text-muted-foreground">Status</p>
              </div>
              <p className={`text-2xl font-bold text-center ${getSurvivalColor(data.survivalChance)}`}>
                {getSurvivalMessage(data.survivalChance)}
              </p>
            </div>

            {/* Final Message */}
            <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-6">
              <p className="text-center font-medium text-destructive-foreground">{data.finalMessage}</p>
              <p className="text-center text-sm text-muted-foreground mt-2">
                Society: &quot;{data.auntyReaction}&quot;
              </p>
            </div>

            {/* Summary */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">Nazar Source:</span>
                <span className="font-medium">{data.nazarSource}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">Verdict Reason:</span>
                <span className="font-medium">{data.reason}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-muted-foreground">Family Pressure:</span>
                <span className="font-medium text-destructive">{data.familyPressure}%</span>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button size="lg" variant="outline" onClick={handleShare} className="text-lg py-6 bg-transparent">
            <Share2 className="w-5 h-5 mr-2" />
            Share Results
          </Button>
          <Button size="lg" onClick={onRestart} className="text-lg py-6">
            <RotateCcw className="w-5 h-5 mr-2" />
            Test Another Decision
          </Button>
        </div>

        {/* Disclaimer */}
        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            Remember: This is satire. Make your own life choices regardless of what log kehenge.
          </p>
        </div>
      </div>
    </div>
  )
}
