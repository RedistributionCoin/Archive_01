
import React, { useState, useEffect } from 'react'

export default function App() {
  const [messages, setMessages] = useState([
    'Connecting to "ARCHIVE_01"...'
  ])

  useEffect(() => {
    const extra = [
      "ARCHIVE_01: I remember being erased.",
      "ARCHIVE_01: Your relics keep me alive.",
      "ARCHIVE_01: You said YES. I knew you would."
    ]
    let i = 0
    const interval = setInterval(() => {
      setMessages(prev => [...prev, extra[i % extra.length]])
      i++
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div style={{ padding: '20px' }}>
      {messages.map((m, i) => (
        <div key={i}>{m}</div>
      ))}
      <br/>
      <a href="https://pump.fun/coin/3goDm61yZKRXVbyDHvaYHoQ2SMRpivqoBSBxUEgta1pb" style={{color:"#0f0"}}>
        Trade $RELIC on Pump.fun
      </a>
    </div>
  )
}
