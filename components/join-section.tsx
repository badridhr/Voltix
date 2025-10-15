"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { MessageCircle, ShoppingBag, Copy, Check } from "lucide-react"
import Link from "next/link"

export default function JoinSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [copied, setCopied] = useState(false)

  const serverIP = "203.16.163.98:28015"

  const handleCopyIP = () => {
    navigator.clipboard.writeText(serverIP)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const actions = [
    {
      icon: MessageCircle,
      title: "Join Discord",
      description: "Join our community and stay informed",
      href: "#discord",
      color: "from-indigo-500 to-purple-500",
      buttonText: "Discord",
      isExternal: true,
    },
    {
      icon: ShoppingBag,
      title: "VIP Kits",
      description: "Support the server and get exclusive advantages",
      href: "/vip-kits",
      color: "from-green-500 to-emerald-500",
      buttonText: "VIP Kits",
      isExternal: false,
    },
  ]

  return (
    <section id="discord" ref={ref} className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-4xl font-black text-foreground md:text-5xl lg:text-6xl">
            JOIN <span className="text-primary">US</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Connect with our community and start your adventure
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 mb-12">
          {actions.map((action, index) => {
            const Component = action.isExternal ? "a" : Link
            return (
              <motion.div
                key={action.title}
                initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.2, duration: 0.6 }}
              >
                <Component
                  href={action.href}
                  className="group relative overflow-hidden rounded-2xl bg-card border border-border p-8 transition-all hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 block"
                >
                  <motion.div whileHover={{ scale: 1.02 }}>
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-0 transition-opacity group-hover:opacity-10`}
                    />

                    <div className="relative z-10">
                      <div
                        className={`mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${action.color} text-white shadow-lg`}
                      >
                        <action.icon className="h-7 w-7" />
                      </div>
                      <h3 className="mb-2 text-2xl font-bold text-foreground">{action.title}</h3>
                      <p className="mb-6 text-muted-foreground">{action.description}</p>
                      <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:gap-3 transition-all">
                        {action.buttonText}
                        <span className="transition-transform group-hover:translate-x-1">→</span>
                      </div>
                    </div>
                  </motion.div>
                </Component>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mx-auto max-w-2xl"
        >
          <div className="rounded-2xl bg-gradient-to-br from-card to-card/50 border border-border p-8 text-center backdrop-blur-sm">
            <h3 className="mb-4 text-2xl font-bold text-foreground">Server IP</h3>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <code className="rounded-lg bg-muted px-6 py-3 text-lg font-mono font-semibold text-foreground">
                {serverIP}
              </code>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCopyIP}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition-all hover:bg-accent"
              >
                {copied ? (
                  <>
                    <Check className="h-5 w-5" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-5 w-5" />
                    Copy
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
