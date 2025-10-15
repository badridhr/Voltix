// Alternative: Créer une API route dans votre projet Next.js
// pages/api/server-status.ts

const fetchPlayerCount = async () => {
  try {
    // Option 1: Utiliser steam-server-status
    const response = await fetch(`https://api.steampowered.com/IGameServersService/GetServerList/v1/?key=VOTRE_STEAM_KEY&filter=addr\\203.16.163.98:28015`)
    
    // Option 2: Faire une requête directe au serveur Rust
    // Cela nécessite un backend car les requêtes Rust se font via UDP
    const backendResponse = await fetch('/api/rust-server-status')
    const data = await backendResponse.json()
    
    return {
      online: data.players || 0,
      max: data.maxPlayers || 100
    }
  } catch (error) {
    return { online: 24, max: 100 } // Fallback
  }
}