"use client"

import { motion } from "framer-motion"
import { MessageCircle, ShoppingBag, Shield, ExternalLink } from "lucide-react"
import Link from "next/link"

export default function Footer() {
  const links = [
    { label: "Discord", href: "#discord", icon: MessageCircle },
    { label: "VIP Kits", href: "/vip-kits", icon: ShoppingBag, isInternal: true },
    { label: "Rules", href: "#rules", icon: Shield },
    { label: "Steam", href: "#", icon: ExternalLink },
  ]

  return (
    <footer className="relative border-t border-border bg-card/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-2xl font-bold text-white">V</span>
              </div>
              <span className="text-xl font-bold text-foreground">
                VOLTIX<span className="text-primary">X2</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The best solo-only Rust server with weekly wipes and balanced mods.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold text-foreground uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.label}>
                  {link.isInternal ? (
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      <link.icon className="h-4 w-4" />
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      <link.icon className="h-4 w-4" />
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold text-foreground uppercase tracking-wider">Information</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Type: Solo Only</li>
              <li>Map: Procedural 3500</li>
              <li>Wipe: Thursday 6:00 PM</li>
              <li>Modded: Yes (x2)</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold text-foreground uppercase tracking-wider">Support</h3>
            <p className="mb-4 text-sm text-muted-foreground leading-relaxed">
              Need help? Contact us on Discord for any questions or issues.
            </p>
            <motion.a
              href="#discord"
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-accent"
            >
              <MessageCircle className="h-4 w-4" />
              Discord
            </motion.a>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Voltix x2 Solo. All rights reserved.
          </p>
          <p className="mt-2 text-xs text-muted-foreground">This server is not affiliated with Facepunch Studios.</p>
        </div>
      </div>
    </footer>
  )
}
