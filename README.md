# sites

Static sites for my projects, published with GitHub Pages.

| Folder | URL |
|---|---|
| `litespec/` | https://quiro90.github.io/sites/litespec/ |

Each top-level folder with a `package.json` is built by `.github/workflows/deploy.yml` and published at `/sites/<folder>/`. To add a site, create its folder with `build` script output in `dist/` and set its base path to `/sites/<folder>`.

## Local

```bash
cd litespec
npm install
npm run dev
```
