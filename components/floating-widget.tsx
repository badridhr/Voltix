"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Users, Zap, X } from "lucide-react"
import { usePlayerCount } from "@/hooks/use-player-count"
import Image from "next/image"

export default function FloatingWidget() {
  const [isVisible, setIsVisible] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const { online, max } = usePlayerCount()

  useEffect(() => {
    const handleScroll = () => {
      // Show widget after scrolling 300px
      setIsVisible(window.scrollY > 300)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleJoinServer = () => {
    window.location.href = "steam://connect/YOUR_IP:PORT"
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-6 right-6 z-50"
        >
          {isMinimized ? (
            // Minimized State
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMinimized(false)}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/50"
            >
              <Users className="h-6 w-6 text-white" />
            </motion.button>
          ) : (
            // Expanded State
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="w-80 rounded-2xl bg-card border border-border shadow-2xl shadow-primary/20 overflow-hidden backdrop-blur-md"
            >
              {/* Header */}
              <div className="relative h-32 overflow-hidden">
                <img src="/rust-game-server-banner.jpg" alt="Server" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                <button
                  onClick={() => setIsMinimized(true)}
                  className="absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm text-foreground transition-colors hover:bg-background"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="mb-3 flex justify-center">
                  <Image src="/voltix-logo.png" alt="Voltix" width={150} height={45} className="h-8 w-auto" />
                </div>

                <h3 className="mb-2 text-lg font-bold text-foreground">
                  VOLTIX<span className="text-primary">X2</span>
                </h3>

                {/* Player Count */}
                <div className="mb-4 flex items-center justify-between rounded-lg bg-muted p-3">
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    <span className="text-sm font-semibold text-foreground">Players Online</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-primary">{online}</span>
                    <span className="text-sm text-muted-foreground">/ {max}</span>
                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  </div>
                </div>

                {/* Join Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleJoinServer}
                  className="w-full flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary to-accent py-3 font-bold text-white shadow-lg shadow-primary/30 transition-all hover:shadow-xl hover:shadow-primary/40"
                >
                  <Zap className="h-5 w-5" />
                  Join Now
                </motion.button>
              </div>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
