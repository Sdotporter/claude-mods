// Columns of glyphs falling slowly down a 1600 by 1000 picture.
const GLYPHS = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789:=*+'

let seed = 1999

// The same picture every time: a small fixed-seed number generator.
const random = () => {
  seed = (seed * 48271) % 2147483647

  return seed / 2147483647
}

const PITCH = 24

const column = (i: number) => {
  const x = i * 40 + 20
  const length = 14 + Math.floor(random() * 10)
  const tall = length * PITCH
  const seconds = Math.round(26 + random() * 20)
  const start = random()
  const strength = Math.round((0.3 + random() * 0.45) * 100) / 100
  // Where the column rests when motion is off, and where it is at time zero.
  const rest = Math.round(-tall + start * (1000 + tall))
  let spans = ''

  for (let g = 0; g < length; g += 1) {
    const glyph = GLYPHS[Math.floor(random() * GLYPHS.length)] ?? '0'
    const head = g === length - 1 ? ' fill="#c8ffd6"' : ''
    spans += `<tspan x="0" y="${(g + 1) * PITCH}"${head}>${glyph}</tspan>`
  }

  return `<g transform="translate(${x} 0)" opacity="${strength}"><g class="fall" transform="translate(0 ${rest})" style="animation-duration:${seconds}s;animation-delay:-${Math.round(start * seconds * 10) / 10}s"><text fill="url(#trail)">${spans}</text></g></g>`
}

const COLUMNS = Array.from({ length: 40 }, (_, i) => column(i)).join('\n')

export const RAIN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<style>
text { font: 20px "Hiragino Sans", "Osaka-Mono", Menlo, monospace; text-anchor: middle; }
.fall { animation-name: fall; animation-timing-function: linear; animation-iteration-count: infinite; }
@keyframes fall { from { transform: translate(0, -580px); } to { transform: translate(0, 1000px); } }
@media (prefers-reduced-motion: reduce) { .fall { animation: none; } }
</style>
<defs><linearGradient id="trail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#00ff41" stop-opacity="0"/><stop offset="0.7" stop-color="#00d437" stop-opacity="0.7"/><stop offset="1" stop-color="#4dff7c"/></linearGradient></defs>
<rect width="1600" height="1000" fill="#020603"/>
${COLUMNS}
</svg>`
