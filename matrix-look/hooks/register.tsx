import type { Register } from 'claude-code'

import { BASE, LOOK } from './look'
import { RAIN } from './rain'

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    try {
      await $.theme.set(LOOK)
    } catch (error) {
      // An older app takes no `style`: keep the colors and the rain.
      $.ui.log(String(error))
      await $.theme.set(BASE)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || e.props.scene !== 'rain') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={RAIN} alt="Green code raining on black" isInteractive />
  })
}
