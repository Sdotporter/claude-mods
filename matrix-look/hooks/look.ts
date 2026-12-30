import type { ThemeMessageRule, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

export const { theme, problems } = makeColors({
  label: 'Matrix',
  only: 'dark',
  contrast: 'more',
  // Red and amber stay, so errors and warnings still stand out.
  roles: { accent: '#00d93a', danger: '#ff5c5c', success: '#5fe08a', warning: '#d9c24a', pro: '#4fd6c0' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#020603',
        'surface-1': '#051009',
        'surface-2': '#08160c',
        'surface-3': '#0b1d11',
        'text-primary': '#5cff87',
        'text-secondary': '#3ddb69',
        'text-muted': '#2fb556',
      },
    },
  },
})

const screen: ThemeMessageRule = { radius: 2, paddingX: 14, paddingY: 10 }

export const BASE: ThemeSetArgs = {
  colors: theme,
  overrideColorScheme: 'dark',
  backdrop: { scene: 'rain', glass: { blur: 6, tint: '#020603', opacity: 0.88 } },
}

export const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    Text: { fontFamily: ['mono'] },
    Heading: { fontFamily: ['mono'], fontWeight: 'bold', color: '#c8ffd6' },
    AssistantMessage: { ...screen, color: '#5cff87', backgroundColor: '#020a05f2' },
    UserMessage: { ...screen, color: '#c8ffd6', backgroundColor: '#06230ff5', borderColor: '#00d93a', borderWidth: 1 },
    ToolUse: { fontFamily: ['mono'], color: '#3ddb69', backgroundColor: '#020a05f2', radius: 2, paddingX: 8 },
  },
}
