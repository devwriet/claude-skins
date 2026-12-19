<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset="docs/brand/banner-light.svg">
    <img alt="skins" src="docs/brand/banner-dark.svg" width="640">
  </picture>
</h1>

<p align="center">
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-555?style=flat-square"></a>
  <img alt="Claude Code 2.1.287+" src="https://img.shields.io/badge/Claude%20Code-2.1.287%2B-555?style=flat-square">
</p>

<p align="center">Tool calls with icons and timings, edits as diff cards, tables, code and Mermaid charts as cards,<br>and seventeen skins you can repaint or have Claude design for you.</p>

**This fork supports the terminal only.** The desktop app code from the original is still here, but it is not tested or maintained.

## What this fork adds

- [idle-compact](idle-compact/README.md), a second mod that compacts before the prompt cache expires
- Code blocks framed, and Copy takes only the block's contents (needs `highlight` on and `tables` set to `on` or `text`; a reply with a part over 9,000 characters keeps Claude Code's drawing)
- Long paragraphs framed with their own Copy button
- Replies labelled with the model that wrote them (older or resumed replies can show the current model instead)
- A `mocha` skin: a softer take on Catppuccin Mocha, with a reply color per model
- An `inkwash` skin in the style of ink-wash painting

## Skin colors

Sample terminal output drawn from each palette, not a screenshot.

### `mocha`

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/previews/mocha-light.svg">
  <img alt="Sample terminal turn and color swatches for the mocha skin" src="docs/previews/mocha-dark.svg">
</picture>

### `inkwash`

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/previews/inkwash-light.svg">
  <img alt="Sample terminal turn and color swatches for the inkwash skin" src="docs/previews/inkwash-dark.svg">
</picture>

## Install

Fork of [hellosverre/claude-skins](https://github.com/hellosverre/claude-skins) (MIT). Needs Claude Code **2.1.287** or later and GitHub access to this repo (SSH key or `gh auth login`). Run both inside Claude Code:

```
/plugin marketplace add devwriet/claude-skins
```

```
/plugin install skins@inkstone
```

Restart Claude Code. Type `/skin` to change the skin; `mocha` is the colorful one. `/skin label <name>` sets the name above your messages (default `User`).

If upstream `skins` is installed, uninstall it first: both use the plugin name `skins`.

### Migrating from `srit-mods`

The marketplace was renamed from `srit-mods` to `inkstone`. Run once inside Claude Code, then restart:

```
/plugin uninstall skins@srit-mods
/plugin uninstall idle-compact@srit-mods
/plugin marketplace remove srit-mods
/plugin marketplace add devwriet/claude-skins
/plugin install skins@inkstone
/plugin install idle-compact@inkstone
```

These commands install for your user account, so if you had it in one project only, pick that scope again.
Skip the `idle-compact` lines if you do not use it. Saved settings or repainted skins might not carry over across the rename.

## Update

This fork has no update check. To update:

```bash
claude plugin marketplace update inkstone
```

```bash
claude plugin update skins@inkstone
```

Then restart Claude Code.

## Uninstall

```bash
claude plugin uninstall skins@inkstone
```

To keep it installed but go back to Claude Code's own drawing, run `/skin off`.

## Use

| Command | What it does |
|---|---|
| `/skin` | Settings: pick a skin with a live preview, toggle parts, repaint any colour |
| `/skin <name>` · `/skin list` | Switch skin (`noir`, `tokyo-night`, `dracula`, `catppuccin`, `rose-pine`, `nord`, `gruvbox`, `kanagawa`, `everforest`, `one-dark`, `solarized`, `night-owl`, `ayu`, `github`, `mono`, `mocha`, `inkwash`), or list every skin including yours |
| `/skin off` | Back to Claude Code's own drawing |
| `/skin rail\|shimmer\|clip\|markdown\|quiet\|charts\|math\|commands\|shell\|highlight\|hints\|links\|copy\|fold on\|off` | Toggle one part |
| `/skin calm` · `calm off` | Turns off shimmer and rails (one line per tool row), folds read-only output, and does not quiet or clip failures; long output can still fold. `calm off` puts back what you had |
| `/skin copy` · `copy code` | Copy Claude's last reply, or just its last code block |
| `/skin prompt left\|right\|plain` | Which side your prompt's outline sits on, or `plain` for a leading marker instead |
| `/skin words claude\|skin` | Whose words the spinner and the turn footer show. `claude` keeps Claude Code's own, whatever the skin says; `skin` (the default) draws the skin's |
| `/skin gallery` | Every element the skin draws, numbered, to point at |
| `/skin pin` · `unpin` · `share` | Give this folder its own look, drop it, or make it the default |

**Design one with Claude.** Ask "make me a skin that feels like a sunset". skins gives Claude a
`design` tool, so it builds the skin and applies it while you watch. Repainting a built-in skin saves
it as your own `my-<skin>`. Choices are remembered across sessions.

## Terminals and platforms

Copy buttons need `/tui fullscreen` to receive clicks. Without it, use `/skin copy` or `/skin copy code`.
Used by hand in Ghostty on macOS. CI runs the engine tests on Linux, Windows and macOS, but does not
click buttons or touch a real clipboard. Details are in [docs/compat.md](docs/compat.md).

## Privacy

skins reads the session directory, your context and plan usage, the theme setting and
`SKINS_THEME` / `COLORFGBG`, and keeps its settings in the mod store. It makes no network calls.
On `auto` it asks the OS for light or dark mode (`defaults` on macOS, `gsettings` on GNOME). In an interactive session with a skin and
`hints` and `charts` on, it appends short prompt hints to the model about Mermaid diagrams and
compact tables (`/skin hints off` turns them off). It writes to the clipboard only when you press a
Copy button or run `/skin copy` (or `/skin copy code`). The code is in [`hooks/`](hooks/) if you want to check.

## Vendored code

Terminal diagrams are laid out by [beautiful-mermaid](https://github.com/lukilabs/beautiful-mermaid)
(MIT), bundled into `hooks/vendor/mermaid-ascii.js` with its licence in the header. To rebuild it:

```bash
cd scripts/vendor && npm install && npm run build
```

## Develop

```bash
git clone https://github.com/devwriet/claude-skins && cd claude-skins
```

```bash
claude --plugin-dir .
```

Saving a file reloads the mod in the running session. Tests: `claude plugin test .` (the `idle-compact` ones fail there; run
`claude plugin test idle-compact`, as [CI](.github/workflows/ci.yml) does). Previews:
`npx tsx scripts/previews.ts` and `npx tsx scripts/skin-samples.ts`. A new built-in skin is one file: copy `hooks/themes/nord.ts`, change
the colours and words, add a line to `hooks/themes/index.ts`.

## License

MIT
