# public

Everything Algorithmias serves through GitHub Pages, from this one repository. **This repository is public:** only
put here what anyone may read. A push to `main` goes live in a few minutes.

| Address | What | Where it comes from |
|---|---|---|
| `algorithmia.tech/` | the website | `npm run export` in algorithmias-website, then `./publish.sh website <its out folder>` |
| `algorithmia.tech/{moments,signals,trendlines,analogia}[.json]` | crypto data, read by the Kora app | cryptom-core writes it here |
| `algorithmia.tech/<name>/` | any other site | `./publish.sh <name> <its build folder>` |

- GitHub Pages gives a repository one domain (`CNAME`). `c-data.algorithmia.tech` still answers: the Algorithmias
  server's tunnel passes it on to `algorithmia.tech`.
- `sites/<name>.txt` lists the files each site published; `publish.sh` uses it to clean up after itself.
- `.nojekyll`: files are served as they are. Pages used to run Jekyll here, which would drop the website's `_next/`.
- The data is large. A clone without it:
  `git clone --filter=blob:none --no-checkout --depth 1 git@github.com:algorithmias/public.git && cd public &&
  git sparse-checkout set --no-cone '/*' '!/moments/' '!/signals/' '!/trendlines/' '!/analogia/' '!/_data/' &&
  git checkout main`
