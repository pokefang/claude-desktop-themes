import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Amber CRT: An amber phosphor terminal. Amber on black, monospace messages. Dark only.
// A theme for the Claude desktop app, by Design Buff (https://designbuff.co). MIT license.

const { theme, problems } = makeColors({
  label: 'Amber CRT',
  only: 'dark',
  roles: {
    accent: '#ffb000',
    danger: '#ff4d4d',
    success: '#7bd88f',
    warning: '#ff8a3d',
    pro: '#d58cff',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0d0a04',
        'surface-1': '#15100a',
        'surface-2': '#1d160d',
        'surface-3': '#261d11',
        'text-primary': '#ffcf7a',
        'text-secondary': '#e6a94d',
        'text-muted': '#b8873a',
      },
    },
  },
})

const COLORS_ONLY: ThemeSetArgs = { colors: theme }

const LOOK: ThemeSetArgs = {
  ...COLORS_ONLY,
  style: {
    Text: { fontFamily: ['mono'] },
    UserMessage: { backgroundColor: 'surface-2', color: 'text-primary', radius: 4, paddingX: 14, paddingY: 10 },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    let set

    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      // Older builds refuse `style`: keep the colours anyway.
      $.ui.log(String(error))
      set = await $.theme.set(COLORS_ONLY)
    }

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
