export const heroes = [
  {
    id: 'knight',
    name: 'Knight',
    sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png',
    maxHp: 100,
    hp: 100,
    abilities: [
      { id:'slash',   name:'Slash',  dmg:20,  hit:0.9 },
      { id:'shield',  name:'Shield Bash', dmg:15, hit:0.95 },
      { id:'heal',    name:'First Aid', heal:20 }
    ]
  },
  {
    id: 'mage',
    name: 'Mage',
    sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/2.png',
    maxHp: 80,
    hp: 80,
    abilities: [
      { id:'fire',  name:'Fireball', dmg:25, hit:0.8 },
      { id:'ice',   name:'Ice Spike',dmg:18, hit:0.9 },
      { id:'blink', name:'Blink',    heal:15 }
    ]
  },
  {
    id: 'archer',
    name: 'Archer',
    sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/3.png',
    maxHp: 90,
    hp: 90,
    abilities: [
      { id:'shot',  name:'Arrow Shot',  dmg:22, hit:0.85 },
      { id:'multi', name:'Multi-Shot',  dmg:15, hit:0.75 },
      { id:'focus', name:'Focus',       heal:10 }
    ]
  },
]

export const enemiesTemplate = [
  { id:'goblin',   name:'Goblin',   sprite:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/100.png',   maxHp:60, hp:60, dmg:12, hit:0.8 },
  { id:'slime',    name:'Slime',    sprite:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/101.png',    maxHp:50, hp:50, dmg:10, hit:0.85},
  { id:'orc',      name:'Orc',      sprite:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/102.png',      maxHp:80, hp:80, dmg:18, hit:0.75},
  { id:'skeleton', name:'Skeleton', sprite:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/103.png', maxHp:70, hp:70, dmg:14, hit:0.8 },
]