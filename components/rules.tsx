"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Shield, Users, Swords, Ban, Heart, AlertTriangle } from "lucide-react"

const rules = [
  {
    icon: Shield,
    title: "No Cheating",
    description: "No hacks, exploits, or scripts allowed. Instant permanent ban.",
  },
  {
    icon: Users,
    title: "Solo Only",
    description: "This is a solo-only server. Teaming or alliances are strictly forbidden.",
  },
  {
    icon: Swords,
    title: "Respect Players",
    description: "Trash talk is acceptable, but stay respectful. No excessive toxicity.",
  },
  {
    icon: Ban,
    title: "No Griefing",
    description: "Don't destroy bases without reason. PvP is encouraged, griefing is not.",
  },
  {
    icon: Heart,
    title: "No Spawn Camping",
    description: "Let new players have a chance. No camping beaches or spawn areas.",
  },
  {
    icon: AlertTriangle,
    title: "Report Bugs",
    description: "If you find a bug, report it on Discord. Don't exploit it.",
  },
]

export default function Rules() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="rules" ref={ref} className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-4xl font-black text-foreground md:text-5xl lg:text-6xl">
            SERVER <span className="text-primary">RULES</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Follow these rules to ensure a fair gaming experience for everyone
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rules.map((rule, index) => (
            <motion.div
              key={rule.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-xl bg-card border border-border p-6 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
            >
              {/* Gradient Overlay on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

              <div className="relative z-10">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-all group-hover:bg-primary group-hover:text-white">
                  <rule.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-foreground">{rule.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{rule.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
