import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Palette from zed-industries/zed assets/themes/one/one.json.
const { theme, problems } = makeColors({
  label: 'Zed One',
  roles: { accent: '#5c78e2', danger: '#d36151', success: '#669f59', warning: '#a48819', pro: '#984ea5' },
  light: {
    roles: { accent: '#5c78e2', danger: '#d36151', success: '#669f59', warning: '#a48819', pro: '#984ea5' },
    git: {
      added: '#669f59',
      removed: '#d36151',
      modified: '#a48819',
      conflicting: '#a48819',
      merged: '#a349ab',
      closed: '#d36151',
      draft: '#7e8086',
    },
    gray: {
      anchors: {
        'surface-0': '#dcdcdd',
        'surface-1': '#ebebec',
        'surface-2': '#fafafa',
        'surface-3': '#fafafa',
        'text-primary': '#242529',
        'text-secondary': '#46464a',
        'text-muted': '#58585a',
      },
    },
  },
  dark: {
    roles: { accent: '#74ade8', danger: '#d07277', success: '#a1c181', warning: '#dec184', pro: '#b477cf' },
    git: {
      added: '#a1c181',
      removed: '#d07277',
      modified: '#dec184',
      conflicting: '#dec184',
      merged: '#c678dd',
      closed: '#d07277',
      draft: '#878a98',
    },
    gray: {
      anchors: {
        'surface-0': '#282c33',
        'surface-1': '#2f343e',
        'surface-2': '#2f343e',
        'surface-3': '#363c47',
        'text-primary': '#dce0e5',
        'text-secondary': '#acb2be',
        'text-muted': '#a9afbc',
      },
    },
  },
  codeTheme: { light: 'one-light', dark: 'one-dark-pro' },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    await $.theme.set(LOOK)

    return next(e)
  })
}
