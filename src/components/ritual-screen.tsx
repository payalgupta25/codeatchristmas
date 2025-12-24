// "use client"

// import { useState, useEffect } from "react"
// import { Card } from "@/components/ui/card"
// import { Progress } from "@/components/ui/progress"
// import { motion, useMotionValue, useTransform } from "framer-motion"
// import { Sparkles } from "lucide-react"

// interface RitualScreenProps {
//   onComplete: () => void
// }

// export function RitualScreen({ onComplete }: RitualScreenProps) {
//   const [step, setStep] = useState<"lemon" | "chilli" | "dance" | "evil_eye" | "mantra" | "complete">("lemon")
//   const [lemonRotation, setLemonRotation] = useState(0)
//   const [chilliClicks, setChilliClicks] = useState(0)
//   const [danceMoves, setDanceMoves] = useState(0)
//   const [evilEyeClicks, setEvilEyeClicks] = useState(0)
//   const [mantraProgress, setMantraProgress] = useState(0)
//   const [isRotating, setIsRotating] = useState(false)

//   const rotation = useMotionValue(0)
//   const scale = useTransform(rotation, [0, 180, 360], [1, 1.2, 1])

//   useEffect(() => {
//     if (lemonRotation >= 720 && step === "lemon") {
//       setStep("chilli")
//     }
//   }, [lemonRotation, step])

//   useEffect(() => {
//     if (chilliClicks >= 7 && step === "chilli") {
//       setStep("dance")
//     }
//   }, [chilliClicks, step])

//   useEffect(() => {
//     if (danceMoves >= 10 && step === "dance") {
//       setStep("evil_eye")
//     }
//   }, [danceMoves, step])

//   useEffect(() => {
//     if (evilEyeClicks >= 5 && step === "evil_eye") {
//       setStep("mantra")
//     }
//   }, [evilEyeClicks, step])

//   useEffect(() => {
//     if (step === "mantra") {
//       const interval = setInterval(() => {
//         setMantraProgress((prev) => {
//           if (prev >= 100) {
//             clearInterval(interval)
//             setStep("complete")
//             setTimeout(onComplete, 1500)
//             return 100
//           }
//           return prev + 2
//         })
//       }, 100)
//       return () => clearInterval(interval)
//     }
//   }, [step, onComplete])

//   const handleLemonDrag = (
//     _event: MouseEvent | TouchEvent | PointerEvent,
//     info: { offset: { x: number; y: number } },
//   ) => {
//     const angle = Math.atan2(info.offset.y, info.offset.x) * (180 / Math.PI)
//     const normalizedAngle = (angle + 360) % 360
//     setLemonRotation(normalizedAngle)
//     rotation.set(normalizedAngle)
//   }

//   const handleChilliClick = () => {
//     setChilliClicks((prev) => prev + 1)
//   }

//   const handleDanceMove = () => {
//     setDanceMoves((prev) => prev + 1)
//   }

//   const handleEvilEyeClick = () => {
//     setEvilEyeClicks((prev) => prev + 1)
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center p-6 bg-background">
//       <div className="max-w-2xl w-full space-y-6">
//         {/* Header */}
//         <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-2">
//           <div className="flex justify-center">
//             <Sparkles className="w-12 h-12 text-accent" />
//           </div>
//           <h1 className="text-4xl font-bold text-balance">Perform the Ritual</h1>
//           <p className="text-lg text-muted-foreground">Complete all steps to protect yourself</p>
//         </motion.div>

//         {/* Ritual Card */}
//         <Card className="p-8 space-y-6 bg-card/90 backdrop-blur">
//           {/* Step 1: Rotate Lemon */}
//           {step === "lemon" && (
//             <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
//               <div className="text-center space-y-2">
//                 <h2 className="text-2xl font-semibold">Step 1: Rotate the Lemon</h2>
//                 <p className="text-sm text-muted-foreground">Rotate approximately 2 times</p>
//               </div>

//               <div className="flex justify-center py-8">
//                 <motion.div
//                   drag
//                   dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
//                   dragElastic={0.1}
//                   onDrag={handleLemonDrag}
//                   style={{ rotate: rotation, scale }}
//                   className="cursor-grab active:cursor-grabbing"
//                   whileTap={{ scale: 1.1 }}
//                 >
//                   <div className="text-9xl select-none">🍋</div>
//                 </motion.div>
//               </div>

//               <div className="space-y-2">
//                 <Progress value={Math.min((lemonRotation / 720) * 100, 100)} className="h-3" indicatorClassName="bg-accent" />
//                 <p className="text-center text-sm text-muted-foreground">
//                   {Math.round((lemonRotation / 720) * 100)}% Complete
//                 </p>
//               </div>
//             </motion.div>
//           )}

//           {/* Step 2: Click Chilli */}
//           {step === "chilli" && (
//             <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
//               <div className="text-center space-y-2">
//                 <h2 className="text-2xl font-semibold">Step 2: Click the Chilli</h2>
//                 <p className="text-sm text-muted-foreground">Click 7 times for protection</p>
//               </div>

//               <div className="flex justify-center py-8">
//                 <motion.button
//                   onClick={handleChilliClick}
//                   whileTap={{ scale: 0.9, rotate: [0, -10, 10, 0] }}
//                   className="text-9xl cursor-pointer select-none focus:outline-none"
//                 >
//                   🌶️
//                 </motion.button>
//               </div>

//               <div className="space-y-2">
//                 <div className="flex justify-center gap-2">
//                   {Array.from({ length: 7 }).map((_, i) => (
//                     <motion.div
//                       key={i}
//                       initial={{ scale: 0 }}
//                       animate={{ scale: i < chilliClicks ? 1 : 0.5 }}
//                       className={`w-3 h-3 rounded-full ${i < chilliClicks ? "bg-accent" : "bg-muted"}`}
//                     />
//                   ))}
//                 </div>
//                 <p className="text-center text-sm text-muted-foreground">{chilliClicks} / 7 clicks</p>
//               </div>
//             </motion.div>
//           )}

//           {/* Step 3: Dance Ritual */}
//           {step === "dance" && (
//             <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
//               <div className="text-center space-y-2">
//                 <h2 className="text-2xl font-semibold">Step 3: Dance Like No One's Watching</h2>
//                 <p className="text-sm text-muted-foreground">Perform 10 wild dance moves!</p>
//               </div>

//               <div className="flex justify-center py-8">
//                 <motion.button
//                   onClick={handleDanceMove}
//                   whileTap={{ scale: 0.9, rotate: [0, 15, -15, 0] }}
//                   animate={{ rotate: [0, 5, -5, 0] }}
//                   transition={{ duration: 0.5, repeat: Number.POSITIVE_INFINITY }}
//                   className="text-9xl cursor-pointer select-none focus:outline-none"
//                 >
//                   💃
//                 </motion.button>
//               </div>

//               <div className="space-y-2">
//                 <div className="flex justify-center gap-2">
//                   {Array.from({ length: 10 }).map((_, i) => (
//                     <motion.div
//                       key={i}
//                       initial={{ scale: 0 }}
//                       animate={{ scale: i < danceMoves ? 1 : 0.5 }}
//                       className={`w-3 h-3 rounded-full ${i < danceMoves ? "bg-accent" : "bg-muted"}`}
//                     />
//                   ))}
//                 </div>
//                 <p className="text-center text-sm text-muted-foreground">{danceMoves} / 10 moves</p>
//               </div>
//             </motion.div>
//           )}

//           {/* Step 4: Ward Off Evil Eye */}
//           {step === "evil_eye" && (
//             <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
//               <div className="text-center space-y-2">
//                 <h2 className="text-2xl font-semibold">Step 4: Ward Off Evil Eye</h2>
//                 <p className="text-sm text-muted-foreground">Click the nazar 5 times to break the curse</p>
//               </div>

//               <div className="flex justify-center py-8">
//                 <motion.button
//                   onClick={handleEvilEyeClick}
//                   whileTap={{ scale: 0.9, rotate: [0, -20, 20, 0] }}
//                   animate={{ opacity: [1, 0.7, 1] }}
//                   transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
//                   className="text-9xl cursor-pointer select-none focus:outline-none"
//                 >
//                   🧿
//                 </motion.button>
//               </div>

//               <div className="space-y-2">
//                 <div className="flex justify-center gap-2">
//                   {Array.from({ length: 5 }).map((_, i) => (
//                     <motion.div
//                       key={i}
//                       initial={{ scale: 0 }}
//                       animate={{ scale: i < evilEyeClicks ? 1 : 0.5 }}
//                       className={`w-3 h-3 rounded-full ${i < evilEyeClicks ? "bg-accent" : "bg-muted"}`}
//                     />
//                   ))}
//                 </div>
//                 <p className="text-center text-sm text-muted-foreground">{evilEyeClicks} / 5 clicks</p>
//               </div>
//             </motion.div>
//           )}

//           {/* Step 5: Mantra */}
//           {step === "mantra" && (
//             <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
//               <div className="text-center space-y-2">
//                 <h2 className="text-2xl font-semibold">Step 5: Chanting Mantra</h2>
//                 <p className="text-sm text-muted-foreground">Cleansing in progress...</p>
//               </div>

//               <div className="py-8 text-center">
//                 <motion.div
//                   animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
//                   transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
//                   className="text-6xl"
//                 >
//                   🙏
//                 </motion.div>
//               </div>

//               <div className="space-y-2">
//                 <Progress value={mantraProgress} className="h-3" indicatorClassName="bg-primary" />
//                 <p className="text-center text-sm text-muted-foreground">{Math.round(mantraProgress)}% Complete</p>
//               </div>
//             </motion.div>
//           )}

//           {/* Complete */}
//           {step === "complete" && (
//             <motion.div
//               initial={{ opacity: 0, scale: 0.9 }}
//               animate={{ opacity: 1, scale: 1 }}
//               className="text-center space-y-6 py-8"
//             >
//               <motion.div animate={{ rotate: 360 }} transition={{ duration: 1 }}>
//                 <div className="text-8xl">✨</div>
//               </motion.div>
//               <h2 className="text-2xl font-semibold text-primary">Ritual Complete!</h2>
//               <p className="text-muted-foreground">You are safe from society's judgment!</p>
//             </motion.div>
//           )}
//         </Card>
//       </div>
//     </div>
//   )
// }


"use client"

import { useState, useRef, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { motion, useMotionValue, useTransform, AnimatePresence } from "framer-motion"
import { Sparkles } from "lucide-react"

interface RitualScreenProps {
  onComplete: () => void
}

export function RitualScreen({ onComplete }: RitualScreenProps) {
  const [step, setStep] = useState<"lemon" | "doll" | "complete">("lemon")
  const [lemonRotations, setLemonRotations] = useState(0)
  const rotation = useMotionValue(0)
  const scale = useTransform(rotation, [0, 180, 360], [1, 1.2, 1])
  const lastAngle = useRef(0)

  // Lemon drag handler
  const handleLemonDrag = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: { offset: { x: number; y: number } },
  ) => {
    const angle = Math.atan2(info.offset.y, info.offset.x) * (180 / Math.PI)
    const normalizedAngle = (angle + 360) % 360
    rotation.set(normalizedAngle)

    // Check for full rotation
    const diff = normalizedAngle - lastAngle.current
    if (diff < -180 || diff > 180) {
      setLemonRotations(prev => prev + 1)
    }
    lastAngle.current = normalizedAngle

    // Move to doll after 3 rotations
    if (lemonRotations >= 2) {
      setStep("doll")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-background">
      <div className="max-w-2xl w-full space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-2">
          <div className="flex justify-center">
            <Sparkles className="w-12 h-12 text-accent" />
          </div>
          <h1 className="text-4xl font-bold text-balance">Perform the Ritual</h1>
          <p className="text-lg text-muted-foreground">Complete the ritual to feel safe</p>
        </motion.div>

        <Card className="p-8 space-y-6 bg-card/90 backdrop-blur text-center relative">

          {/* Step 1: Lemon Spin */}
          {step === "lemon" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <h2 className="text-2xl font-semibold">Step 1: Rotate the Lemon 🍋</h2>
              <motion.div
                drag
                dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                dragElastic={0.2}
                onDrag={handleLemonDrag}
                style={{ rotate: rotation, scale }}
                className="cursor-grab active:cursor-grabbing mx-auto w-36 h-36 flex items-center justify-center"
                whileTap={{ scale: 1.1 }}
              >
                <div className="text-8xl select-none">🍋</div>
              </motion.div>
              <p className="text-sm text-muted-foreground">
                Rotate it 3 full turns 🔄 ({lemonRotations} / 3)
              </p>
            </motion.div>
          )}

          {/* Step 2: Doll + Spirit */}
          {step === "doll" && (
            <DollStep onComplete={() => setStep("complete")} />
          )}

          {/* Step 3: Complete / Safe Report */}
          {step === "complete" && (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-6 py-8">
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 1 }}>
                <div className="text-8xl">✨</div>
              </motion.div>
              <h2 className="text-2xl font-semibold text-primary">Ritual Complete!</h2>
              <p className="text-muted-foreground">The spirit is gone! You are now safe and free from any curse 🛡️</p>
              <motion.div
                animate={{ y: [0, -10, 0], opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-6xl"
              >
                🕊️
              </motion.div>
            </motion.div>
          )}

        </Card>
      </div>
    </div>
  )
}

// Doll + Spirit Animation Component
function DollStep({ onComplete }: { onComplete: () => void }) {
  const [showSpirit, setShowSpirit] = useState(false)

  useEffect(() => {
    // Show spirit after 2 seconds of doll spinning
    const spiritTimer = setTimeout(() => setShowSpirit(true), 2000)
    // Complete ritual after 5 seconds
    const completeTimer = setTimeout(onComplete, 5000)
    return () => {
      clearTimeout(spiritTimer)
      clearTimeout(completeTimer)
    }
  }, [onComplete])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative h-80 flex flex-col items-center justify-center">
      <h2 className="text-2xl font-semibold mb-4">Step 2: Spin the Doll 🪆</h2>

      {/* Doll spinning */}
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
        className="text-9xl cursor-pointer select-none"
      >
        🪆
      </motion.div>

      {/* Spirit animation */}
      <AnimatePresence>
        {showSpirit && (
          <motion.div
            key="spirit"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 10 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute text-9xl text-red-500 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none"
          >
            👻
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
