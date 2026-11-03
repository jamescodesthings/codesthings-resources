# Icons

Thin-line icons for the codesthings.com sites: 24px grid, stroke 1.75, round caps and joins, `currentColor` only. The SVGs in `svg/` are the source of truth; `dist/` is generated and committed.

Seeded from base-website's `icon.ejs` (canonical) and the CV's icons. The CV's filled icons (`ant`, `camera`, `chip`, `database`, `make`, `nativescript`, `pin`, `serverless`, `teamcity`) were redrawn in the stroked style, and `download` and `back` were added. Several outlines are adapted from Lucide (ISC licence).

The sites do not consume this library yet. Resources plan Tasks 8 to 10 wire base-website, cv and campsnap-filters to it through `shared/` later.

## Rebuild

```
make icons
```

Writes `dist/sprite.svg`, `dist/icons.css`, `dist/ejs/<name>.ejs` and `dist/png/<name>-{16,24,32,64}.png`. The PNGs use `rsvg-convert` with a near-black `#14161d` stroke and are skipped with a warning when it is missing. Output is sorted, so a rebuild with no change gives no diff.

## Usage

- EJS: `<%- include('icons/web') %>` with `dist/ejs/` on the include path. The partial carries `class="icon"`, `aria-hidden="true"` and `focusable="false"`.
- Sprite: inline `dist/sprite.svg` once per page, then `<svg class="icon" aria-hidden="true"><use href="#i-web"/></svg>`. From a separate file use `href="sprite.svg#i-web"`.
- CSS: load `dist/icons.css`. `.icon` is 1em square and follows the text colour; `.icon--sm` and `.icon--lg` scale it. Set `color` on the icon or its parent.

## Every icon

| Name | Preview | EJS | Sprite | CSS |
|---|---|---|---|---|
| `ant` | <img src="svg/ant.svg" width="24"> | `<%- include('icons/ant') %>` | `<svg class="icon"><use href="sprite.svg#i-ant"/></svg>` | `.icon` |
| `aperture` | <img src="svg/aperture.svg" width="24"> | `<%- include('icons/aperture') %>` | `<svg class="icon"><use href="sprite.svg#i-aperture"/></svg>` | `.icon` |
| `arrow` | <img src="svg/arrow.svg" width="24"> | `<%- include('icons/arrow') %>` | `<svg class="icon"><use href="sprite.svg#i-arrow"/></svg>` | `.icon` |
| `back` | <img src="svg/back.svg" width="24"> | `<%- include('icons/back') %>` | `<svg class="icon"><use href="sprite.svg#i-back"/></svg>` | `.icon` |
| `blog` | <img src="svg/blog.svg" width="24"> | `<%- include('icons/blog') %>` | `<svg class="icon"><use href="sprite.svg#i-blog"/></svg>` | `.icon` |
| `camera` | <img src="svg/camera.svg" width="24"> | `<%- include('icons/camera') %>` | `<svg class="icon"><use href="sprite.svg#i-camera"/></svg>` | `.icon` |
| `check` | <img src="svg/check.svg" width="24"> | `<%- include('icons/check') %>` | `<svg class="icon"><use href="sprite.svg#i-check"/></svg>` | `.icon` |
| `chevron` | <img src="svg/chevron.svg" width="24"> | `<%- include('icons/chevron') %>` | `<svg class="icon"><use href="sprite.svg#i-chevron"/></svg>` | `.icon` |
| `chip` | <img src="svg/chip.svg" width="24"> | `<%- include('icons/chip') %>` | `<svg class="icon"><use href="sprite.svg#i-chip"/></svg>` | `.icon` |
| `close` | <img src="svg/close.svg" width="24"> | `<%- include('icons/close') %>` | `<svg class="icon"><use href="sprite.svg#i-close"/></svg>` | `.icon` |
| `copy` | <img src="svg/copy.svg" width="24"> | `<%- include('icons/copy') %>` | `<svg class="icon"><use href="sprite.svg#i-copy"/></svg>` | `.icon` |
| `cube` | <img src="svg/cube.svg" width="24"> | `<%- include('icons/cube') %>` | `<svg class="icon"><use href="sprite.svg#i-cube"/></svg>` | `.icon` |
| `cv` | <img src="svg/cv.svg" width="24"> | `<%- include('icons/cv') %>` | `<svg class="icon"><use href="sprite.svg#i-cv"/></svg>` | `.icon` |
| `database` | <img src="svg/database.svg" width="24"> | `<%- include('icons/database') %>` | `<svg class="icon"><use href="sprite.svg#i-database"/></svg>` | `.icon` |
| `download` | <img src="svg/download.svg" width="24"> | `<%- include('icons/download') %>` | `<svg class="icon"><use href="sprite.svg#i-download"/></svg>` | `.icon` |
| `email` | <img src="svg/email.svg" width="24"> | `<%- include('icons/email') %>` | `<svg class="icon"><use href="sprite.svg#i-email"/></svg>` | `.icon` |
| `external` | <img src="svg/external.svg" width="24"> | `<%- include('icons/external') %>` | `<svg class="icon"><use href="sprite.svg#i-external"/></svg>` | `.icon` |
| `github` | <img src="svg/github.svg" width="24"> | `<%- include('icons/github') %>` | `<svg class="icon"><use href="sprite.svg#i-github"/></svg>` | `.icon` |
| `home` | <img src="svg/home.svg" width="24"> | `<%- include('icons/home') %>` | `<svg class="icon"><use href="sprite.svg#i-home"/></svg>` | `.icon` |
| `info` | <img src="svg/info.svg" width="24"> | `<%- include('icons/info') %>` | `<svg class="icon"><use href="sprite.svg#i-info"/></svg>` | `.icon` |
| `instagram` | <img src="svg/instagram.svg" width="24"> | `<%- include('icons/instagram') %>` | `<svg class="icon"><use href="sprite.svg#i-instagram"/></svg>` | `.icon` |
| `linkedin` | <img src="svg/linkedin.svg" width="24"> | `<%- include('icons/linkedin') %>` | `<svg class="icon"><use href="sprite.svg#i-linkedin"/></svg>` | `.icon` |
| `make` | <img src="svg/make.svg" width="24"> | `<%- include('icons/make') %>` | `<svg class="icon"><use href="sprite.svg#i-make"/></svg>` | `.icon` |
| `makerworld` | <img src="svg/makerworld.svg" width="24"> | `<%- include('icons/makerworld') %>` | `<svg class="icon"><use href="sprite.svg#i-makerworld"/></svg>` | `.icon` |
| `moon` | <img src="svg/moon.svg" width="24"> | `<%- include('icons/moon') %>` | `<svg class="icon"><use href="sprite.svg#i-moon"/></svg>` | `.icon` |
| `nativescript` | <img src="svg/nativescript.svg" width="24"> | `<%- include('icons/nativescript') %>` | `<svg class="icon"><use href="sprite.svg#i-nativescript"/></svg>` | `.icon` |
| `pen` | <img src="svg/pen.svg" width="24"> | `<%- include('icons/pen') %>` | `<svg class="icon"><use href="sprite.svg#i-pen"/></svg>` | `.icon` |
| `pin` | <img src="svg/pin.svg" width="24"> | `<%- include('icons/pin') %>` | `<svg class="icon"><use href="sprite.svg#i-pin"/></svg>` | `.icon` |
| `play` | <img src="svg/play.svg" width="24"> | `<%- include('icons/play') %>` | `<svg class="icon"><use href="sprite.svg#i-play"/></svg>` | `.icon` |
| `pulse` | <img src="svg/pulse.svg" width="24"> | `<%- include('icons/pulse') %>` | `<svg class="icon"><use href="sprite.svg#i-pulse"/></svg>` | `.icon` |
| `rss` | <img src="svg/rss.svg" width="24"> | `<%- include('icons/rss') %>` | `<svg class="icon"><use href="sprite.svg#i-rss"/></svg>` | `.icon` |
| `serverless` | <img src="svg/serverless.svg" width="24"> | `<%- include('icons/serverless') %>` | `<svg class="icon"><use href="sprite.svg#i-serverless"/></svg>` | `.icon` |
| `settings` | <img src="svg/settings.svg" width="24"> | `<%- include('icons/settings') %>` | `<svg class="icon"><use href="sprite.svg#i-settings"/></svg>` | `.icon` |
| `sun` | <img src="svg/sun.svg" width="24"> | `<%- include('icons/sun') %>` | `<svg class="icon"><use href="sprite.svg#i-sun"/></svg>` | `.icon` |
| `teamcity` | <img src="svg/teamcity.svg" width="24"> | `<%- include('icons/teamcity') %>` | `<svg class="icon"><use href="sprite.svg#i-teamcity"/></svg>` | `.icon` |
| `terminal` | <img src="svg/terminal.svg" width="24"> | `<%- include('icons/terminal') %>` | `<svg class="icon"><use href="sprite.svg#i-terminal"/></svg>` | `.icon` |
| `tip` | <img src="svg/tip.svg" width="24"> | `<%- include('icons/tip') %>` | `<svg class="icon"><use href="sprite.svg#i-tip"/></svg>` | `.icon` |
| `warning` | <img src="svg/warning.svg" width="24"> | `<%- include('icons/warning') %>` | `<svg class="icon"><use href="sprite.svg#i-warning"/></svg>` | `.icon` |
| `web` | <img src="svg/web.svg" width="24"> | `<%- include('icons/web') %>` | `<svg class="icon"><use href="sprite.svg#i-web"/></svg>` | `.icon` |
