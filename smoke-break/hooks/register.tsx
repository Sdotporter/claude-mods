import type { Register } from 'claude-code'

import { critter, CRITTER_ALT, LEAF, SCENE_COUNT } from './art'

const CRITTERS = Array.from({ length: SCENE_COUNT }, (_, first) => critter(first))

export const register: Register = on => {
  // Each prompt opens on the next scene, so short turns show all three too.
  let turn = -1

  on('prompt.submit', ($, e, next) => {
    turn += 1

    return next(e)
  })

  on('ui.render', { component: 'Spinner' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'vscode') {
      return next(e)
    }

    const { Box, Svg, Text } = $.ui.resolve(e)
    const words = `${e.props.message ?? e.props.word}${e.props.suffix}`
    const source = CRITTERS[Math.max(turn, 0) % SCENE_COUNT] ?? critter(0)

    return (
      <Box alignItems="center" gap="sm">
        <Svg source={LEAF} alt="Working" width={32} height={32} isInteractive />
        <Text dimColor>{words}</Text>
        <Svg source={source} alt={CRITTER_ALT} width={68} height={36} isInteractive />
      </Box>
    )
  })
}
