# quiro90.github.io

Sites for my projects, published with GitHub Pages.

| Folder | URL |
|---|---|
| `home/` | https://quiro90.github.io/ |
| `litespec/` | https://quiro90.github.io/litespec/ |

`.github/workflows/deploy.yml` publishes on every push to `main`:

- `home/` is plain static HTML, copied to the root.
- Each other top-level folder with a `package.json` is built (`npm ci && npm run build`, output in `dist/`) and published at `/<folder>/`.

To add a site, create its folder, set its base path to `/<folder>` and add a card for it in `home/index.html`.

## Local

```bash
cd litespec
npm install
npm run dev
```
