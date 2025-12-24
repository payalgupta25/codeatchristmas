"use client"

import { useState } from "react"
import { LandingScreen } from "@/components/landing-screen"
import { InputScreen } from "@/components/input-screen"
import { JudgmentScreen } from "@/components/judgment-screen"
import { NazarScreen } from "@/components/nazar-screen"
import { RitualScreen } from "@/components/ritual-screen"
import { ResultScreen } from "@/components/result-screen"

export type GameState = "landing" | "input" | "judgment" | "nazar" | "ritual" | "result"

export interface JudgmentData {
  action: string
  auntyReaction: string
  familyPressure: number
  verdict: "approved" | "disapproved"
  reason: string
  nazarRisk: number
  nazarSource: string
  societyDamage: number
  nazarDamage: number
  survivalChance: number
  finalMessage: string
}

export default function Page() {
  const [gameState, setGameState] = useState<GameState>("landing")
  const [judgmentData, setJudgmentData] = useState<JudgmentData | null>(null)

  return (
    <div className="min-h-screen bg-background">
      {gameState === "landing" && <LandingScreen onStart={() => setGameState("input")} />}
      {gameState === "input" && (
        <InputScreen
          onSubmit={(data) => {
            setJudgmentData(data)
            setGameState("judgment")
          }}
        />
      )}
      {gameState === "judgment" && judgmentData && (
        <JudgmentScreen data={judgmentData} onNext={() => setGameState("nazar")} />
      )}
      {gameState === "nazar" && judgmentData && (
        <NazarScreen
          data={judgmentData}
          onIgnore={() => {
            setJudgmentData({
              ...judgmentData,
              nazarDamage: judgmentData.nazarDamage + 25,
              survivalChance: Math.max(0, judgmentData.survivalChance - 25),
            })
            setGameState("result")
          }}
          onRitual={() => setGameState("ritual")}
        />
      )}
      {gameState === "ritual" && judgmentData && <RitualScreen onComplete={() => setGameState("result")} />}
      {gameState === "result" && judgmentData && (
        <ResultScreen
          data={judgmentData}
          onRestart={() => {
            setGameState("landing")
            setJudgmentData(null)
          }}
        />
      )}
    </div>
  )
}
