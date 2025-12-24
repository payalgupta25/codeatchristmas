"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { JudgmentData } from "@/app/page"
import { ArrowRight } from "lucide-react"

interface InputScreenProps {
  onSubmit: (data: JudgmentData) => void
}

export function InputScreen({ onSubmit }: InputScreenProps) {
  const [action, setAction] = useState("")

  const handleSubmit = () => {
    if (!action.trim()) return

    // Generate judgment based on action
    const judgment = generateJudgment(action)
    onSubmit(judgment)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center space-y-4">
          <CardTitle className="text-4xl font-bold text-balance">What Did You Do?</CardTitle>
          <CardDescription className="text-lg">Enter your action and face society&apos;s judgment</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <Textarea
              placeholder="e.g., Bought new iPhone, Quit job, Solo trip, Got tattoo..."
              value={action}
              onChange={(e) => setAction(e.target.value)}
              className="min-h-32 text-lg resize-none"
            />
            <div className="flex flex-wrap gap-2">
              {["Bought new iPhone", "Quit job", "Solo trip", "Got tattoo", "Broke up"].map((example) => (
                <Button key={example} variant="outline" size="sm" onClick={() => setAction(example)}>
                  {example}
                </Button>
              ))}
            </div>
          </div>

          <Button className="w-full text-lg py-6" disabled={!action.trim()} onClick={handleSubmit}>
            Face The Judgment
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

function generateJudgment(action: string): JudgmentData {
  const lowerAction = action.toLowerCase()

  // Rule-based judgment logic
  let auntyReaction = ""
  let familyPressure = 0
  let verdict: "approved" | "disapproved" = "disapproved"
  let reason = ""
  let nazarRisk = 0
  let nazarSource = ""
  let societyDamage = 0

  // iPhone/expensive purchases
  if (lowerAction.includes("iphone") || lowerAction.includes("phone") || lowerAction.includes("expensive")) {
    auntyReaction = "Itna paisa kahan se aaya? 🤔"
    familyPressure = 85
    verdict = "disapproved"
    reason = "Unnecessary spending detected"
    nazarRisk = 92
    nazarSource = "Pados wali aunty"
    societyDamage = 85
  }
  // Job related
  else if (lowerAction.includes("quit") || lowerAction.includes("job")) {
    auntyReaction = "Achi naukri chhod di? Paagal ho gaye ho! 😱"
    familyPressure = 95
    verdict = "disapproved"
    reason = "Career stability compromised"
    nazarRisk = 78
    nazarSource = "Close relative (most dangerous)"
    societyDamage = 92
  }
  // Travel/solo trip
  else if (lowerAction.includes("trip") || lowerAction.includes("travel") || lowerAction.includes("solo")) {
    auntyReaction = "Akele kahan ja rahe ho? Log kya kahenge? 🙄"
    familyPressure = 75
    verdict = "disapproved"
    reason = "Age inappropriate behavior"
    nazarRisk = 68
    nazarSource = "Office colleague"
    societyDamage = 72
  }
  // Tattoo/piercing
  else if (lowerAction.includes("tattoo") || lowerAction.includes("piercing")) {
    auntyReaction = "Shaadi mein kya dikhayenge? 😠"
    familyPressure = 88
    verdict = "disapproved"
    reason = "Tradition mismatch"
    nazarRisk = 65
    nazarSource = "Family friend"
    societyDamage = 80
  }
  // Relationship
  else if (lowerAction.includes("broke up") || lowerAction.includes("breakup") || lowerAction.includes("divorce")) {
    auntyReaction = "Hum toh pehle hi keh rahe the... 😏"
    familyPressure = 90
    verdict = "disapproved"
    reason = "Relative comparison failed"
    nazarRisk = 55
    nazarSource = "Distant relative"
    societyDamage = 78
  }
  // Car/bike
  else if (lowerAction.includes("car") || lowerAction.includes("bike")) {
    auntyReaction = "Kitne paise lagaye honge? 💸"
    familyPressure = 70
    verdict = "disapproved"
    reason = "Showing off detected"
    nazarRisk = 88
    nazarSource = "Neighbor aunty (very dangerous)"
    societyDamage = 75
  }
  // Default
  else {
    auntyReaction = "Yeh kya kar diya tumne? 🤨"
    familyPressure = 65
    verdict = "disapproved"
    reason = "General disapproval"
    nazarRisk = 60
    nazarSource = "Random aunty"
    societyDamage = 70
  }

  const nazarDamage = nazarRisk - 10
  const survivalChance = Math.max(5, 100 - societyDamage - nazarDamage / 2)

  return {
    action,
    auntyReaction,
    familyPressure,
    verdict,
    reason,
    nazarRisk,
    nazarSource,
    societyDamage,
    nazarDamage,
    survivalChance: Math.round(survivalChance),
    finalMessage: "Society forgave nothing. Nazar incoming.",
  }
}
