import { expect, test } from 'claude-code/testing'

for (const surface of ['desktop', 'vscode'] as const) {
  test(`draws leaf, words and critter on ${surface}`, async $ => {
    const ui = await $.ui.mount({
      plugin: 'smoke-break', surface, component: 'Spinner',
      props: { word: 'Running a command', message: null, suffix: '…', mode: 'tool-use' },
    })
    const drawn = JSON.stringify(await ui.drawn())
    expect(drawn).toContain('Running a command…')
    expect(drawn).toContain('class=\\"dot d0\\"')
    expect(drawn).toContain('class=\\"torch\\"')
  })
}
