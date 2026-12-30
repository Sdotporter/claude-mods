import { expect, test } from 'claude-code/testing'

import { problems } from './look'
import { RAIN } from './rain'

test('the desktop app will paint the colors', async () => {
  expect(problems.filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
})

test('the rain is small enough and draws', async $ => {
  expect(RAIN.length).toBeLessThan(55000)
  const ui = await $.ui.mount({
    plugin: 'matrix-look', surface: 'desktop', component: 'Backdrop',
    props: { scene: 'rain', plugin: 'matrix-look', glass: { blur: 6, opacity: 0.88 } },
  })
  expect(JSON.stringify(await ui.drawn())).toContain('Green code raining')
})

test('session start sets the whole look', async ($, on) => {
  const sets: unknown[] = []
  on('theme.set', (_, e) => {
    sets.push(e)

    return { value: { isDrawn: true, requestId: 'backdrop' } }
  })
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(sets).toHaveLength(1)
  expect(JSON.stringify(sets[0])).toContain('UserMessage')
})
