import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Signal CRT: A green phosphor terminal. Bright green on black, monospace messages. Dark only.
// A theme for the Claude desktop app, by Design Buff (https://designbuff.co). MIT license.

const { theme, problems } = makeColors({
  label: 'Signal CRT',
  only: 'dark',
  roles: {
    accent: '#33ff66',
    danger: '#ff5a4d',
    success: '#3df0d0',
    warning: '#ffd24a',
    pro: '#d58cff',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#040a05',
        'surface-1': '#09130b',
        'surface-2': '#0f1d12',
        'surface-3': '#16281a',
        'text-primary': '#8dffa8',
        'text-secondary': '#4fd36f',
        'text-muted': '#3fb25d',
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
