# Claude desktop themes

Themes that reskin the Claude desktop app. Pick one, install it with one line, and the app changes colour in light and dark. By [Design Buff](https://designbuff.co).

## Install

Add this collection once, then install any theme from it:

```
/plugin marketplace add pokefang/claude-desktop-themes
/plugin install graphite@claude-desktop-themes
```

Or in one step: `/plugin install graphite --marketplace pokefang/claude-desktop-themes`. Swap `graphite` for any theme name below. Themes draw in the desktop and mobile apps only. The terminal does not draw them.

## Themes

### Graphite
Cool instrument grey with one orange pointer. Light and dark.

![Graphite](docs/graphite.png)

`/plugin install graphite --marketplace pokefang/claude-desktop-themes`

### Paper
Warm cream pages and ink-blue accents, lamp-lit paper in dark. Light and dark.

![Paper](docs/paper.png)

`/plugin install paper --marketplace pokefang/claude-desktop-themes`

### Harbor
Misty blue-grey by day, deep sea navy by night, teal accent. Light and dark.

![Harbor](docs/harbor.png)

`/plugin install harbor --marketplace pokefang/claude-desktop-themes`

### Lilac
Soft violet-tinted surfaces with a bright violet accent. Light and dark.

![Lilac](docs/lilac.png)

`/plugin install lilac --marketplace pokefang/claude-desktop-themes`

### Signal CRT
A green phosphor terminal. Bright green on black, monospace messages. Dark only.

![Signal CRT](docs/signal-crt.png)

`/plugin install signal-crt --marketplace pokefang/claude-desktop-themes`

### Amber CRT
An amber phosphor terminal. Amber on black, monospace messages. Dark only.

![Amber CRT](docs/amber-crt.png)

`/plugin install amber-crt --marketplace pokefang/claude-desktop-themes`

## Status colours

Every theme keeps the same meaning for the dots beside your chats: accent is a new reply, warning needs input, danger failed, success done, and grey idle. The previews above are mockups drawn from each theme's palette.

## How a theme is built

Each folder in `themes/` is a complete plugin: a manifest, a `register.ts` that sets the colours and message style when a session starts, and a copy of the shared `make-colors` file. Each theme must stand alone, so the shared file is copied into every theme rather than linked. After updating `shared/make-colors.js`, run `scripts/sync-make-colors.sh` to copy it everywhere.

Every palette is checked against contrast rules when it loads. If Desktop would refuse a palette, the theme shows a notice and falls back to the app's own colours.

## License

MIT. Use, change and share the themes, and keep the "by Design Buff" credit in the files. See [LICENSE](LICENSE).
