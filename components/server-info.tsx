"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Map, Calendar, Wrench, Users } from "lucide-react"

const serverSpecs = [
  {
    icon: Users,
    label: "Server Type",
    value: "Solo Only",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Map,
    label: "Map",
    value: "Procedural 3500",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Calendar,
    label: "Wipe",
    value: "Weekly",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Wrench,
    label: "Modded",
    value: "Yes (x2)",
    color: "from-orange-500 to-red-500",
  },
]

export default function ServerInfo() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="info" ref={ref} className="relative py-20 lg:py-32">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-4xl font-black text-foreground md:text-5xl lg:text-6xl">
            SERVER <span className="text-primary">INFORMATION</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Discover the features of our Voltix x2 Solo Rust server
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {serverSpecs.map((spec, index) => (
            <motion.div
              key={spec.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              className="group relative overflow-hidden rounded-xl bg-card border border-border p-6 text-center"
            >
              {/* Animated Background */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${spec.color} opacity-0 transition-opacity group-hover:opacity-10`}
              />

              <div className="relative z-10">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`mx-auto mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${spec.color} text-white shadow-lg`}
                >
                  <spec.icon className="h-8 w-8" />
                </motion.div>
                <p className="mb-2 text-sm font-medium text-muted-foreground">{spec.label}</p>
                <p className="text-2xl font-bold text-foreground">{spec.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-12 rounded-2xl bg-gradient-to-br from-card to-card/50 border border-border p-8 backdrop-blur-sm"
        >
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-4 text-2xl font-bold text-foreground">Installed Mods</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Gather multiplier x2
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Teleportation system
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Starter kits
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Remove tool
                </li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-2xl font-bold text-foreground">Next Wipe</h3>
              <div className="rounded-lg bg-primary/10 border border-primary/20 p-4">
                <p className="text-3xl font-black text-primary">Thursday 6:00 PM</p>
                <p className="mt-2 text-sm text-muted-foreground">Server wipes every Thursday at 6:00 PM (EST)</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
