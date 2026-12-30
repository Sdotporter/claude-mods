// The leaf: seven leaflets of round dots that turn about the stem in 3D.
type Dot = { x: number; y: number; z: number; r: number }

const FRAMES = 24
const LEAFLETS = [[0, 5], [-36, 4], [36, 4], [-72, 3], [72, 3], [-112, 2], [112, 2]] as const
const PITCH = 2.7

const dots: Dot[] = [{ x: 0, y: 0, z: 0, r: 1.1 }, { x: 0, y: 2.7, z: 0, r: 0.8 }, { x: 0, y: 5.2, z: 0, r: 0.7 }]

for (const [degrees, count] of LEAFLETS) {
  const angle = (degrees * Math.PI) / 180

  for (let i = 1; i <= count; i += 1) {
    const reach = i * PITCH
    const along = i / count
    // Fat in the middle of a leaflet, small at its tip; tips curl backwards.
    const r = i === count ? 0.75 : 1.35 - Math.abs(along - 0.5) * 0.5
    dots.push({ x: Math.sin(angle) * reach, y: -Math.cos(angle) * reach, z: -0.022 * reach * reach, r })
  }
}

const n = (value: number) => String(Math.round(value * 100) / 100)

const pose = ({ x, z }: Dot, turn: number) => {
  const across = x * Math.cos(turn) + z * Math.sin(turn)
  const depth = z * Math.cos(turn) - x * Math.sin(turn)
  const near = Math.max(-1, Math.min(1, depth / 9))

  return { across, down: depth * 0.22, scale: 1 + near * 0.3, opacity: 0.8 + near * 0.2 }
}

const frames = dots.map((dot, i) => {
  const steps = Array.from({ length: FRAMES + 1 }, (_, f) => {
    const p = pose(dot, (f / FRAMES) * Math.PI * 2)

    return `${n((f / FRAMES) * 100)}%{transform:translate(${n(p.across)}px,${n(dot.y + p.down)}px) scale(${n(p.scale)});opacity:${n(p.opacity)}}`
  })

  return `@keyframes d${i}{${steps.join('')}}.d${i}{animation-name:d${i}}`
})

export const LEAF = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="-12 -15.6 24 24">
<style>
.dot { animation-duration: 2.6s; animation-timing-function: linear; animation-iteration-count: infinite; }
${frames.join('\n')}
@media (prefers-reduced-motion: reduce) { .dot { animation: none; } }
</style>
<g fill="#57c75c">${dots.map((dot, i) => `<circle class="dot d${i}" r="${n(dot.r)}" transform="translate(${n(dot.x)} ${n(dot.y)})"/>`).join('')}</g>
</svg>`

// The critter: one body, three scenes of six seconds each.
const SCENES = ['a pixel critter smoking a joint', 'a pixel critter hitting a bong', 'a pixel critter taking a dab'] as const

export const SCENE_COUNT = SCENES.length

const puffs = (x: number, y: number, color: string, size = 1) =>
  `<g fill="${color}">${['a', 'b', 'c'].map((name, i) =>
    `<circle class="puff ${name}" cx="${x + (i % 2) * 0.6}" cy="${y}" r="${n(size * (1 + (i % 2) * 0.3))}"/>`).join('')}</g>`

const cloud = (x: number, y: number) =>
  `<g class="cloud" fill="#b4b4b4"><circle cx="${x}" cy="${y}" r="1.5"/><circle cx="${x + 2}" cy="${y - 1}" r="1.9"/><circle cx="${x + 4.2}" cy="${y - 0.2}" r="1.5"/><circle cx="${x + 2.4}" cy="${y + 0.8}" r="1.3"/></g>`

const JOINT = `<g class="bob"><g transform="rotate(-10 12 12.5)">
<path fill="#d8c69a" d="M11 12H13V13.2H11Z"/><path fill="#f7f3e8" stroke="#a89f8a" stroke-width="0.2" d="M13 11.9H19.5V13.3H13Z"/>
<rect class="ember" x="19.5" y="11.8" width="1.3" height="1.6" fill="#e2452b"/></g></g>${puffs(20.5, 9.5, '#9a9a9a')}`

const BONG = `<path fill="#5fb7c9" opacity="0.55" d="M16 7H19V12H20V13H21V17H14V13H15V12H16Z"/>
<path fill="#8fe0ee" d="M15.5 6H19.5V7H15.5Z"/><path fill="#2f8fd0" d="M14 14H21V17H14Z"/>
<path fill="#d9f6ff" opacity="0.8" d="M16.5 8H17V12H16.5Z"/>
<path fill="#5fb7c9" d="M21 13H22V12H23V11H24V12H23V13H22V14H21Z"/><path fill="#7a4b2a" d="M23 9.5H26V11H23Z"/>
<path class="bowl" fill="#e2452b" d="M23.4 8.8H25.6V9.5H23.4Z"/>
<g fill="#e4f8ff"><rect class="bubble" x="15.5" y="15.6" width="0.9" height="0.9"/><rect class="bubble b2" x="17.4" y="15.6" width="0.9" height="0.9"/><rect class="bubble b3" x="19" y="15.6" width="0.9" height="0.9"/></g>
<path class="fill" fill="#dcdcdc" d="M16 7H19V13H16Z"/>${cloud(18, 4)}`

const DAB = `<path fill="#a77bd6" opacity="0.65" d="M16 10H18V13H20V17H14V13H16Z"/>
<path fill="#cdb0ee" d="M15.5 9H18.5V10H15.5Z"/><path fill="#7d4fb8" d="M14 15H20V17H14Z"/>
<path fill="#cdb0ee" d="M20 13H22V12H23V14H20Z"/>
<path class="hot" fill="#d8d8d8" d="M22 9H23V11H25V9H26V12H22Z"/>
<g fill="#e4f8ff"><rect class="bubble" x="15.3" y="15.8" width="0.8" height="0.8"/><rect class="bubble b2" x="17.6" y="15.8" width="0.8" height="0.8"/></g>
<g class="torch"><path fill="#59b6ff" d="M27 10H29V12H27Z"/><path fill="#e6f6ff" d="M28 10.5H29V11.5H28Z"/><path fill="#8a8a8a" d="M29 10H31V12H29Z"/><path fill="#c94f3d" d="M30 12H32V17H30Z"/></g>
<g class="tool"><path fill="#c9c9c9" d="M23.6 3H24.4V9H23.6Z"/><path fill="#f2b32c" d="M23 8.6H25V10H23Z"/></g>${cloud(18, 6)}`

/** The critter's routine, opening on scene `first` and moving on every six seconds. */
export const critter = (first: number) => {
  const scenes = [JOINT, BONG, DAB].map((art, i) => {
    const place = (i - first + SCENE_COUNT) % SCENE_COUNT

    return `<g class="scene${place === 0 ? ' first' : ''}" style="animation-delay:${place === 0 ? 0 : place * 6 - 18}s">${art}</g>`
  })

  return `<svg xmlns="http://www.w3.org/2000/svg" width="68" height="36" viewBox="0 0 34 18">
<style>
.scene { opacity: 0; animation: scene 18s linear infinite; }
.first { opacity: 1; }
.puff { opacity: 0; animation: puff 3s ease-out infinite; }
.b { animation-delay: 1s; }
.c { animation-delay: 2s; }
.ember { animation: ember 3s ease-in-out infinite; }
.bob { animation: bob 3s ease-in-out infinite; }
.bubble { animation: bubble 0.75s linear infinite; }
.b2 { animation-delay: -0.25s; }
.b3 { animation-delay: -0.5s; }
.bowl { animation: bowl 6s linear infinite; }
.fill { opacity: 0; animation: fill 6s linear infinite; }
.cloud { opacity: 0; animation: cloud 6s ease-out infinite; }
.hot { animation: hot 6s linear infinite; }
.torch { animation: torch 6s linear infinite; }
.tool { opacity: 0; animation: tool 6s ease-in-out infinite; }
@keyframes scene { 0%, 32.5% { opacity: 1; } 33.3%, 99.2% { opacity: 0; } 100% { opacity: 1; } }
@keyframes puff { 0% { opacity: 0; transform: translate(0, 0); } 20% { opacity: 0.8; } 100% { opacity: 0; transform: translate(2px, -8px); } }
@keyframes ember { 0%, 100% { fill: #e2452b; } 50% { fill: #ffb03a; } }
@keyframes bob { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(0, 0.4px); } }
@keyframes bubble { 0% { transform: translate(0, 0); opacity: 1; } 100% { transform: translate(0, -2px); opacity: 0.2; } }
@keyframes bowl { 0%, 60%, 100% { fill: #6b7a35; } 10%, 50% { fill: #ff8a2a; } }
@keyframes fill { 0%, 8% { opacity: 0; } 50% { opacity: 0.85; } 60%, 100% { opacity: 0; } }
@keyframes cloud { 0%, 58% { opacity: 0; transform: translate(0, 0); } 66% { opacity: 0.9; } 95%, 100% { opacity: 0; transform: translate(4px, -4px); } }
@keyframes hot { 0% { fill: #d8d8d8; } 28%, 40% { fill: #ff6a2a; } 65%, 100% { fill: #d8d8d8; } }
@keyframes torch { 0%, 30% { opacity: 1; } 34%, 97% { opacity: 0; } 100% { opacity: 1; } }
@keyframes tool { 0%, 34% { opacity: 0; transform: translate(0, -3px); } 38% { opacity: 1; } 44%, 56% { opacity: 1; transform: translate(0, 1px); } 62%, 100% { opacity: 0; transform: translate(0, -3px); } }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; } .first .puff { opacity: 0.5; } .b { transform: translate(1px, -3px); } .c { transform: translate(0, -6px); } }
</style>
<g fill="#d97757"><path d="M4 14H5V17H4ZM6 14H7V17H6ZM11 14H12V17H11ZM13 14H14V17H13Z"/></g>
<g class="bob">
<path fill="#d97757" d="M3 6H15V9H17V11H15V15H3V11H1V9H3Z"/>
<path fill="#1f1512" d="M5 9H7V10H5ZM11 9H13V10H11Z"/>
<path fill="#b85c3f" d="M5 8H7V9H5ZM11 8H13V9H11Z"/>
<path fill="#e2452b" opacity="0.7" d="M5 10H7V10.4H5ZM11 10H13V10.4H11Z"/>
</g>
${scenes.join('\n')}
</svg>`
}

export const CRITTER_ALT = `Taking turns: ${SCENES.join(', ')}`
