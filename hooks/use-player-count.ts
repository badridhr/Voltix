"use client"

import { useState, useEffect } from "react"

// Mock function to simulate player count
// Replace this with your actual API call
async function fetchPlayerCount() {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // Return mock data - replace with actual API call
  return {
    online: Math.floor(Math.random() * 50) + 10, // Random between 10-60
    max: 70,
  }
}

export function usePlayerCount() {
  const [playerCount, setPlayerCount] = useState({ online: 15, max: 70 })

  useEffect(() => {
    // Initial fetch
    fetchPlayerCount().then(setPlayerCount)

    // Update every 30 seconds
    const interval = setInterval(() => {
      fetchPlayerCount().then(setPlayerCount)
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  return playerCount
}
