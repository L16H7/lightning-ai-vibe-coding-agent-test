import React from 'react'

export default function HpBar({ hp, max }) {
  const pct = Math.max(0, hp) / max * 100
  return (
    <div className="hp-bar">
      <div
        className="hp-bar-fill"
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}