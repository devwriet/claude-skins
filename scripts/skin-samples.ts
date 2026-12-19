// Draws a terminal-style sample and the colour swatches for this fork's own skins,
// from their palettes. An illustration, not a screenshot. Run: `npx tsx scripts/skin-samples.ts`.

import { writeFileSync } from 'node:fs'
import { join } from 'node:path'

import { toLight } from '../hooks/light'
import type { Palette, Skin } from '../hooks/skin'
import inkwash from '../hooks/themes/inkwash'
import mocha from '../hooks/themes/mocha'

const SLOTS = ['user', 'fg', 'muted', 'read', 'write', 'run', 'search', 'web', 'mcp', 'ok', 'warn', 'err'] as const

function sample(skin: Skin, p: Palette, background: string): string {
  const line = (y: number, spans: [string, string][]): string =>
    `<text x="20" y="${y}" xml:space="preserve">${spans.map(([color, body]) => `<tspan fill="${color}">${body}</tspan>`).join('')}</text>`

  const rows = [
    line(32, [[p.user, '▍ '], [p.fg, 'add rate limiting to the hub api']]),
    line(64, [[p.ok, '● '], [p.run, 'Bash'], [p.muted, '  pnpm test --filter hub   2.1s']]),
    line(86, [[p.muted, '┃']]),
    line(108, [[p.ok, '● '], [p.read, 'Read'], [p.muted, '  src/server.ts   0.1s']]),
    line(130, [[p.muted, '┃']]),
    line(152, [[p.ok, '● '], [p.write, 'Edit'], [p.muted, '  src/server.ts   +2 −1']]),
    line(174, [[p.muted, '┃']]),
    line(196, [[p.err, '✕ '], [p.search, 'Grep'], [p.muted, '  rateLimit   '], [p.err, 'exit 1']]),
    line(232, [[p.warn, `${skin.spinner[0]}…`]]),
  ]

  const swatches = SLOTS.map((slot, i) => {
    const x = 20 + (i % 6) * 120
    const y = 254 + Math.floor(i / 6) * 44

    return `<rect x="${x}" y="${y}" width="24" height="24" rx="4" fill="${p[slot]}"/><text x="${x + 32}" y="${y + 10}" font-size="11" fill="${p.fg}">${slot}</text><text x="${x + 32}" y="${y + 23}" font-size="11" fill="${p.muted}">${p[slot]}</text>`
  })

  return `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="344" viewBox="0 0 760 344" font-family="ui-monospace, Menlo, monospace" font-size="14"><rect width="760" height="344" rx="12" fill="${background}"/>${rows.join('')}${swatches.join('')}</svg>\n`
}

for (const skin of [mocha, inkwash]) {
  const out = (theme: string): string => join(import.meta.dirname, '..', 'docs', 'previews', `${skin.name}-${theme}.svg`)
  writeFileSync(out('dark'), sample(skin, skin.palette, '#151515'))
  writeFileSync(out('light'), sample(skin, skin.light ?? toLight(skin.palette), '#ffffff'))
}
