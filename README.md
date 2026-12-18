# quiro90.github.io

Sites for my projects, published with GitHub Pages.

| Folder | URL |
|---|---|
| `home/` | https://quiro90.github.io/ |
| `litespec/` | https://quiro90.github.io/litespec/ |
| Unicorn | Moved to https://unicornhub.cloud ([repo](https://github.com/quiro90/unicornhub)). `home/unicorn/` keeps redirects from the old URLs |

`.github/workflows/deploy.yml` publishes on every push to `main`:

- `home/` is plain static HTML, copied to the root.
- Each other top-level folder with a `package.json` is built (`npm ci && npm run build`, output in `dist/`) and published at `/<folder>/`.

To add a site, create its folder, set its base path to `/<folder>` and add a card for it in `home/index.html`.

## LiteSpec releases

At build time, the site reads `CHANGELOG.md` and `CHANGELOG.ES.md` from [LiteSpec](https://github.com/quiro90/liteSpec) and checks which versions have a stable GitHub Release. The home page and installation examples use the latest matching entry. The benchmark keeps the version used in the experiment.

Publishing a LiteSpec tag does not rebuild this repository. Run **Deploy sites** manually after a release to refresh GitHub Pages without a code change. For an offline preview, set `LITESPEC_CHANGELOG_DIR` to a local LiteSpec checkout. This skips the GitHub lookup and hides per-release download links.

## Local

Run the LiteSpec site locally:

```bash
cd litespec
npm install
npm run dev
```

`home/` is plain static HTML and can be opened directly or served with any static server.
