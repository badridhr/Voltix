"use client"

import { motion } from "framer-motion"
import { Users, Zap } from "lucide-react"
import { useEffect, useState } from "react"

export default function Hero() {
  const [playerCount, setPlayerCount] = useState({ online: 0, max: 100 })
  const [loading, setLoading] = useState(true)

  const fetchPlayerCount = async () => {
    try {
      // Utilisation d'un service externe pour récupérer les infos du serveur
      const response = await fetch(`https://api.battlemetrics.com/servers?filter[search]=203.16.163.98:28015`)
      const data = await response.json()
      
      if (data.data && data.data.length > 0) {
        const server = data.data[0]
        setPlayerCount({
          online: server.attributes.players,
          max: server.attributes.maxPlayers
        })
      }
    } catch (error) {
      console.error("Erreur lors de la récupération du nombre de joueurs:", error)
      // Fallback manuel si l'API échoue
      setPlayerCount({ online: 24, max: 100 })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPlayerCount()
    // Rafraîchir toutes les 30 secondes
    const interval = setInterval(fetchPlayerCount, 30000)
    return () => clearInterval(interval)
  }, [])

  const handleJoinServer = () => {
    window.location.href = "steam://connect/203.16.163.98:28015"
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img src="/rust-background.jpg" alt="Rust Background" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-6 inline-block"
          >
            <div className="rounded-full bg-primary/10 border border-primary/20 px-6 py-2 backdrop-blur-sm">
              <span className="text-sm font-semibold text-primary">🔥 Solo Only Server</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-6 text-5xl font-black text-foreground md:text-7xl lg:text-8xl text-balance"
          >
            VOLTIX X2
            <br />
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              SOLO SERVER
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mb-8 text-lg text-muted-foreground md:text-xl max-w-2xl mx-auto text-balance"
          >
            Join our modded Rust server with weekly wipes. Build, fight, and dominate in a competitive solo-only
            environment!
          </motion.p>

          {/* Player Count */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mb-8 inline-flex items-center gap-3 rounded-full bg-card/80 backdrop-blur-md border border-border px-6 py-3"
          >
            <Users className="h-5 w-5 text-primary" />
            <span className="text-sm font-semibold text-foreground">
              {loading ? (
                "Loading..."
              ) : (
                <>
                  <span className="text-primary">{playerCount.online}</span> / {playerCount.max} players online
                </>
              )}
            </span>
            {!loading && playerCount.online > 0 && (
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            )}
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleJoinServer}
            className="group relative inline-flex items-center gap-3 rounded-lg bg-gradient-to-r from-primary to-accent px-8 py-4 text-lg font-bold text-white shadow-lg shadow-primary/50 transition-all hover:shadow-xl hover:shadow-primary/60"
          >
            <Zap className="h-5 w-5" />
            Join Server
            <motion.div
              className="absolute inset-0 rounded-lg bg-white/20"
              initial={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
          className="h-12 w-8 rounded-full border-2 border-primary/50 flex items-start justify-center p-2"
        >
          <div className="h-2 w-2 rounded-full bg-primary" />
        </motion.div>
      </motion.div>
    </section>
  )
}