import type { Skin } from '../skin'

// Ink on paper: ink at different dilutions, paper whites, and vermilion seal paste as the one colour.
const skin: Skin = {
  name: 'inkwash',
  label: 'Ink wash',
  palette: {
    read: '#b9b5ab',
    write: '#e6e0d0',
    run: '#d3cdbf',
    search: '#a7a49c',
    web: '#959390',
    mcp: '#c4bfb3',
    other: '#aaa69d',
    user: '#d4553f',
    fg: '#ece6d6',
    muted: '#807d76',
    surface: '#232220',
    zebra: '#1c1b19',
    ok: '#cfc9ba',
    err: '#d4553f',
    warn: '#d98b6a',
  },
  light: {
    read: '#54514b',
    write: '#1c1b19',
    run: '#2e2c29',
    search: '#66625b',
    web: '#75716a',
    mcp: '#43413c',
    other: '#5e5a53',
    user: '#b23a26',
    fg: '#24221f',
    muted: '#797468',
    surface: '#e9e2cf',
    zebra: '#f1ebda',
    ok: '#3a3833',
    err: '#b23a26',
    warn: '#9a4a2c',
  },
  spinner: ['Grinding ink', 'Wetting the brush', 'Brushing', 'Washing', 'Letting it bleed', 'Sealing'],
  done: ['Brushed', 'Inked', 'Dried', 'Sealed'],
}

export default skin
