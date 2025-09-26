import React, { useState } from 'react'
import { heroes as heroSeeds, enemiesTemplate } from './data.js'
import Card from './components/Card.jsx'
import CombatLog from './components/CombatLog.jsx'
import ChatBox from './components/ChatBox.jsx'   // ← new line

export default function App() {
  const [heroes, setHeroes] = useState(heroSeeds.map(h => ({ ...h })))
  const [enemies, setEnemies] = useState(enemiesTemplate.map(e => ({ ...e })))
  const [phase, setPhase] = useState('pickHero')
  const [activeHero, setActiveHero] = useState(null)
  const [pickedAbility, setPickedAbility] = useState(null)
  const [banner, setBanner] = useState(null)
  const [log, setLog] = useState([])

  // helpers
  const alive = arr => arr.filter(u => u.hp > 0)
  const addLog = line => setLog(l => [line, ...l])

  // hero clicked
  const selectHero = h => {
    if (phase !== 'pickHero') return
    setActiveHero(h)
    setPhase('pickAbility')
  }

  // ability clicked
  const chooseAbility = ab => {
    setPickedAbility(ab)
    setPhase('pickTarget')
  }

  // target clicked
  const attack = tgt => {
    if (Math.random() < (pickedAbility.hit ?? 1)) {
      const dmg = pickedAbility.dmg ?? 0
      tgt.hp -= dmg
      addLog(`${activeHero.name} hits ${tgt.name} for ${dmg}`)
      tgt.flash = true
    } else {
      addLog(`${activeHero.name} misses ${tgt.name}`)
      tgt.shake = true
    }
    setEnemies([...enemies])
    cleanupVisual(tgt)
    endHeroTurn()
  }

  const cleanupVisual = tgt => {
    setTimeout(() => {
      delete tgt.flash
      delete tgt.shake
      setEnemies([...enemies])
    }, 450)
  }

  const endHeroTurn = () => {
    setPhase('enemyTurn')
    setTimeout(enemyTurn, 600)
  }

  // simple enemy AI
  const enemyTurn = () => {
    const e = alive(enemies)[0]
    const h = alive(heroes)[Math.floor(Math.random() * alive(heroes).length)]
    if (!e || !h) return
    if (Math.random() < e.hit) {
      h.hp -= e.dmg
      addLog(`${e.name} hits ${h.name} for ${e.dmg}`)
      h.flash = true
    } else {
      addLog(`${e.name} misses ${h.name}`)
      h.shake = true
    }
    setHeroes([...heroes])
    cleanupVisual(h)

    if (!alive(enemies).length) setBanner('victory!')
    else if (!alive(heroes).length) setBanner('defeat!')
    else {
      setActiveHero(null)
      setPickedAbility(null)
      setPhase('pickHero')
    }
  }

  const reset = () => {
    setHeroes(heroSeeds.map(h => ({ ...h })))
    setEnemies(enemiesTemplate.map(e => ({ ...e })))
    setPhase('pickHero')
    setBanner(null)
    setLog([])
  }

  const abilityLabel = ab => {
    if (ab.dmg) {
      const hitPct = Math.round((ab.hit ?? 1) * 100)
      return `${ab.name} (${ab.dmg} dmg • ${hitPct}% hit)`
    }
    if (ab.heal) return `${ab.name} (+${ab.heal} hp)`
    return ab.name
  }

  return (
    <>
      <div style={{ display: 'flex', height: '100%' }}>
        {/* left side */}
        <div style={{ padding: 20, flex: 1 }}>
          {banner && (
            <div style={{ fontSize: 32, textAlign: 'center', marginBottom: 20 }}>
              {banner.toUpperCase()}{' '}
              <button onClick={reset}>reset</button>
            </div>
          )}

          <h3>heroes</h3>
          <div style={{ display: 'flex' }}>
            {heroes.map(h => (
              <Card
                key={h.id}
                unit={h}
                isActive={activeHero?.id === h.id}
                onClick={() => selectHero(h)}
              />
            ))}
          </div>

          {phase === 'pickAbility' && (
            <div style={{ margin: '12px 0' }}>
              {activeHero.abilities.map(ab => (
                <button
                  key={ab.id}
                  style={{ marginRight: 8 }}
                  onClick={() => chooseAbility(ab)}
                >
                  {abilityLabel(ab)}
                </button>
              ))}
            </div>
          )}

          <h3>enemies</h3>
          <div style={{ display: 'flex' }}>
            {enemies.map(e => (
              <Card
                key={e.id}
                unit={e}
                isActive={phase === 'pickTarget' && pickedAbility && !banner}
                onClick={() => phase === 'pickTarget' && attack(e)}
              />
            ))}
          </div>
        </div>

        {/* right rail */}
        <div style={{ width: 300 }}>
          <CombatLog logs={log} />
        </div>
      </div>

      {/* chat bar */}
      <ChatBox />
    </>
  )
}