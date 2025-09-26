import React, { useRef, useEffect } from 'react'

export default function CombatLog({ logs }) {
  // always keep the newest entry visible
  const endRef = useRef(null)
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [logs])

  return (
    <div
      style={{
        width: 280,
        padding: 16,
        background: 'rgba(182, 55, 55, 0.05)',   // slightly lighter panel
        borderLeft: '2px solid rgba(255,255,255,0.12)',
        backdropFilter: 'blur(4px)',
        color: '#f1f1f1',                       // light text for dark bg
        fontFamily: 'monospace',
        fontSize: 13,
        lineHeight: 1.4,
        overflowY: 'auto',
        color: 'red'
      }}
    >
      {logs.map((l, i) => (
        <div key={i} style={{ marginBottom: 4 }}>
          {l}
        </div>
      ))}
      <div ref={endRef} />
    </div>
  )
}