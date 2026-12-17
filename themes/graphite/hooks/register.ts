import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Graphite: Cool instrument grey with one orange pointer.
// A theme for the Claude desktop app, by Design Buff (https://designbuff.co). MIT license.

const { theme, problems } = makeColors({
  label: 'Graphite',
  roles: {
    accent: '#ff4f00',
    danger: '#d02e3e',
    success: '#2f8a57',
    warning: '#c09010',
    pro: '#6a5ae0',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#e9eaec',
        'surface-1': '#f2f3f4',
        'surface-2': '#fafafa',
        'text-primary': '#121315',
        'text-secondary': '#3a3c40',
        'text-muted': '#5c5f66',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#141517',
        'surface-1': '#1a1b1e',
        'surface-2': '#212226',
        'surface-3': '#28292d',
        'text-primary': '#f1f2f4',
        'text-secondary': '#c7c9ce',
        'text-muted': '#979aa1',
      },
    },
  },
})

const COLORS_ONLY: ThemeSetArgs = { colors: theme }

const LOOK: ThemeSetArgs = {
  ...COLORS_ONLY,
  style: {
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
