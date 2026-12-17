import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Lilac: Soft violet-tinted surfaces with a bright violet accent.
// A theme for the Claude desktop app, by Design Buff (https://designbuff.co). MIT license.

const { theme, problems } = makeColors({
  label: 'Lilac',
  roles: {
    accent: '#7a4de0',
    danger: '#c9423f',
    success: '#2f8a57',
    warning: '#b3861a',
    pro: '#c0399b',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#e9e5f2',
        'surface-1': '#f0edf7',
        'surface-2': '#f8f6fc',
        'text-primary': '#231d36',
        'text-secondary': '#463d63',
        'text-muted': '#61577f',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#16121f',
        'surface-1': '#1d1829',
        'surface-2': '#251f33',
        'surface-3': '#2d263d',
        'text-primary': '#f0ecfa',
        'text-secondary': '#cdc5e3',
        'text-muted': '#a59cc2',
      },
    },
  },
})

const COLORS_ONLY: ThemeSetArgs = { colors: theme }

const LOOK: ThemeSetArgs = {
  ...COLORS_ONLY,
  style: {
    UserMessage: { backgroundColor: 'surface-2', color: 'text-primary', radius: 10, paddingX: 14, paddingY: 10 },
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
