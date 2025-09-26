import React from 'react'
import HpBar from './HpBar.jsx'

export default function Card({ unit, isActive, onClick }) {
  const dead = unit.hp <= 0
  return (
    <div
      onClick={dead ? null : onClick}
      style={{
        width: 160,                          // ↑ from 110
        padding: 12,                         // ↑ from 6
        margin: 8,                           // ↑ from 4
        border: `2px solid ${
          dead ? 'gray' : isActive ? '#fff' : 'transparent'
        }`,
        borderRadius: 12,
        textAlign: 'center',
        opacity: dead ? 0.35 : 1,
        background: 'rgba(255,255,255,0.03)',
        boxShadow: dead
          ? 'none'
          : '0 2px 6px rgba(0,0,0,0.4)',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        transform: dead ? 'none' : 'translateY(0)',
        cursor: dead ? 'default' : 'pointer',
        animation: unit.flash ? 'flash 0.4s' : undefined
      }}
      className="card-hover"               // for hover in CSS
    >
      <img
        src={unit.sprite}
        alt=""
        width={96}                          // ↑ from 64
        height={96}
        style={{
          animation: unit.shake ? 'shake 0.4s' : undefined,
          filter: dead ? 'grayscale(80%)' : 'none'
        }}
      />
      <div style={{ fontSize: 14, marginTop: 6 }}>{unit.name}</div>
      <HpBar hp={unit.hp} max={unit.maxHp} />
    </div>
  )
}