import { motion } from "motion/react"
import Navbar from "@/src/components/Navbar"
import { 
  Map, 
  CheckCircle2, 
  Circle, 
  Lock, 
  ArrowRight,
  BookOpen,
  Zap,
  Star
} from "lucide-react"
import { Button } from "@/src/components/ui/button"

const ROADMAP_STEPS = [
  {
    id: 1,
    title: "Foundations of React",
    description: "Master JSX, Components, and Props.",
    status: "completed",
    skills: ["JSX", "Components", "Props"]
  },
  {
    id: 2,
    title: "Hooks & State Management",
    description: "Learn useState, useEffect, and Context API.",
    status: "in-progress",
    skills: ["useState", "useEffect", "Context API"]
  },
  {
    id: 3,
    title: "Advanced Patterns",
    description: "Higher Order Components and Render Props.",
    status: "locked",
    skills: ["HOCs", "Render Props", "Custom Hooks"]
  },
  {
    id: 4,
    title: "Performance Optimization",
    description: "Memoization, Lazy Loading, and Code Splitting.",
    status: "locked",
    skills: ["useMemo", "useCallback", "Suspense"]
  },
  {
    id: 5,
    title: "Full-Stack Integration",
    description: "Connecting React to a Backend API.",
    status: "locked",
    skills: ["Fetch API", "Axios", "REST", "GraphQL"]
  }
]

export default function LearningRoadmap() {
  return (
    <div className="min-h-screen bg-muted/30 pb-20">
      <Navbar />
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
          <div>
            <h1 className="text-3xl font-bold">Your Learning Roadmap</h1>
            <p className="text-muted-foreground">Master <span className="text-primary font-bold">Frontend Development</span> step by step.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Overall Progress</p>
              <p className="text-xl font-bold text-primary">35%</p>
            </div>
            <div className="w-32 h-3 bg-muted rounded-full overflow-hidden border">
              <div className="h-full bg-primary w-[35%]" />
            </div>
          </div>
        </div>

        {/* Roadmap Path */}
        <div className="relative space-y-12">
          {/* Vertical Line */}
          <div className="absolute left-6 top-0 bottom-0 w-1 bg-muted border-x z-0" />

          {ROADMAP_STEPS.map((step, index) => (
            <motion.div 
              key={step.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative z-10 flex gap-8 items-start"
            >
              {/* Icon / Status */}
              <div className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg border-4 border-background shrink-0 ${
                step.status === 'completed' ? 'bg-green-500 text-white' : 
                step.status === 'in-progress' ? 'bg-primary text-white animate-pulse' : 
                'bg-muted text-muted-foreground'
              }`}>
                {step.status === 'completed' ? <CheckCircle2 className="h-6 w-6" /> : 
                 step.status === 'in-progress' ? <Zap className="h-6 w-6" /> : 
                 <Lock className="h-5 w-5" />}
              </div>

              {/* Content Card */}
              <div className={`flex-1 p-6 rounded-2xl border bg-background shadow-sm transition-all ${
                step.status === 'locked' ? 'opacity-60 grayscale' : 'hover:shadow-md'
              }`}>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold mb-1">{step.title}</h3>
                    <p className="text-muted-foreground text-sm">{step.description}</p>
                  </div>
                  {step.status === 'completed' && (
                    <div className="flex items-center gap-1 text-xs font-bold text-green-500 bg-green-500/10 px-2 py-1 rounded-full">
                      <Star className="h-3 w-3 fill-current" />
                      Mastered
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {step.skills.map(skill => (
                    <span key={skill} className="text-xs bg-muted px-2 py-1 rounded-md font-medium">
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full bg-muted border-2 border-background flex items-center justify-center text-[10px] font-bold">
                        {String.fromCharCode(64 + i)}
                      </div>
                    ))}
                    <div className="w-8 h-8 rounded-full bg-primary/10 border-2 border-background flex items-center justify-center text-[10px] font-bold text-primary">
                      +12
                    </div>
                  </div>
                  <Button 
                    variant={step.status === 'locked' ? 'ghost' : 'default'} 
                    disabled={step.status === 'locked'}
                    className="rounded-xl"
                  >
                    {step.status === 'completed' ? 'Review' : 'Continue'} <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* AI Suggestion */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-16 p-8 rounded-3xl bg-gradient-to-br from-primary to-purple-600 text-white shadow-xl relative overflow-hidden"
        >
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-6 w-6" />
              <h3 className="text-xl font-bold">AI Learning Suggestion</h3>
            </div>
            <p className="text-white/90 mb-6 max-w-2xl">
              Based on your progress in "Hooks & State Management", we recommend connecting with <span className="font-bold underline">Alex Johnson</span>. He is a master of the Context API and is currently looking to learn Python, which you can teach!
            </p>
            <Button variant="secondary" className="rounded-xl px-8">Connect with Alex</Button>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        </motion.div>
      </main>
    </div>
  )
}
