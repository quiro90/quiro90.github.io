# quiro90.github.io

Sites for my projects, published with GitHub Pages.

| Folder | URL |
|---|---|
| `home/` | https://quiro90.github.io/ |
| `litespec/` | https://quiro90.github.io/litespec/ |
| `unicorn/` | https://quiro90.github.io/unicorn/ |

`.github/workflows/deploy.yml` publishes on every push to `main`:

- `home/` is plain static HTML, copied to the root.
- Each other top-level folder with a `package.json` is built (`npm ci && npm run build`, output in `dist/`) and published at `/<folder>/`.

To add a site, create its folder, set its base path to `/<folder>` and add a card for it in `home/index.html`.

## LiteSpec releases

At build time, the site reads `CHANGELOG.md` and `CHANGELOG.ES.md` from [LiteSpec](https://github.com/quiro90/liteSpec) and checks which versions have a stable GitHub Release. The home page and installation examples use the latest matching entry. The benchmark keeps the version used in the experiment.

Publishing a LiteSpec tag does not rebuild this repository. Run **Deploy sites** manually after a release to refresh GitHub Pages without a code change. For an offline preview, set `LITESPEC_CHANGELOG_DIR` to a local LiteSpec checkout. This skips the GitHub lookup and hides per-release download links.

## Unicorn

At build time, the site reads `README.md` from [Unicorn](https://github.com/quiro90/unicorn) to pull the footer support links. The `/unicorn/release/` page loads `CHANGELOG.md` and `CHANGELOG.ES.md` directly from GitHub in the browser.

## Local

Run an Astro site locally:

```bash
cd litespec # or unicorn
npm install
npm run dev
```

`home/` is plain static HTML and can be opened directly or served with any static server.
