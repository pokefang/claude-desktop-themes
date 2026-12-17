import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Harbor: Misty blue-grey by day, deep sea navy by night, teal accent.
// A theme for the Claude desktop app, by Design Buff (https://designbuff.co). MIT license.

const { theme, problems } = makeColors({
  label: 'Harbor',
  roles: {
    accent: '#0f8f8f',
    danger: '#c8453f',
    success: '#2f8a57',
    warning: '#b0841a',
    pro: '#6a63c9',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#dfe9ee',
        'surface-1': '#e8f0f4',
        'surface-2': '#f3f8fa',
        'text-primary': '#0f2430',
        'text-secondary': '#2f4a58',
        'text-muted': '#4a6574',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0c1a22',
        'surface-1': '#112530',
        'surface-2': '#16303c',
        'surface-3': '#1b3846',
        'text-primary': '#e6f2f7',
        'text-secondary': '#b7d0db',
        'text-muted': '#8fb0bf',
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
