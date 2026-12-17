import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Paper: Warm cream pages and ink-blue accents, lamp-lit paper in dark.
// A theme for the Claude desktop app, by Design Buff (https://designbuff.co). MIT license.

const { theme, problems } = makeColors({
  label: 'Paper',
  roles: {
    accent: '#2f5d8c',
    danger: '#b3392f',
    success: '#4e7d3a',
    warning: '#a86f14',
    pro: '#6d4f94',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#efe6d3',
        'surface-1': '#f4ecdc',
        'surface-2': '#faf5e9',
        'text-primary': '#2a241d',
        'text-secondary': '#544a3d',
        'text-muted': '#6a5f50',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1f1a15',
        'surface-1': '#28221b',
        'surface-2': '#312a22',
        'surface-3': '#3a3229',
        'text-primary': '#f0e7d7',
        'text-secondary': '#cfc4b2',
        'text-muted': '#aca08d',
      },
    },
  },
})

const COLORS_ONLY: ThemeSetArgs = { colors: theme }

const LOOK: ThemeSetArgs = {
  ...COLORS_ONLY,
  style: {
    UserMessage: { backgroundColor: 'surface-2', color: 'text-primary', radius: 12, paddingX: 14, paddingY: 10 },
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
