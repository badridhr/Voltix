"use client"

import { useEffect, useState } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import Rules from "@/components/rules"
import ServerInfo from "@/components/server-info"
import JoinSection from "@/components/join-section"
import Footer from "@/components/footer"
import FloatingWidget from "@/components/floating-widget"
import Loader from "@/components/loader"

export default function Home() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <Loader />
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Rules />
      <ServerInfo />
      <JoinSection />
      <Footer />
      <FloatingWidget />
    </main>
  )
}
