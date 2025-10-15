// app/api/rust-server-status/route.ts
export async function GET() {
  try {
    // Implémentez la logique pour interroger votre serveur Rust
    // Vous pouvez utiliser le package 'gamedig'
    const Gamedig = require('gamedig')
    
    const state = await Gamedig.query({
      type: 'rust',
      host: '203.16.163.98',
      port: 28015
    })
    
    return Response.json({
      online: state.players.length,
      max: state.maxplayers
    })
  } catch (error) {
    return Response.json({ online: 0, max: 100 })
  }
}