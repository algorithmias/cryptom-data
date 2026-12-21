#!/usr/bin/env bash
# publish.sh <site> <folder>: put a site's built files into this repo, replacing what it published before.
#
#   ./publish.sh website ../algorithmias/algorithmias-website/out     # the main site, at /
#   ./publish.sh docs ../some-service/build                          # any other site, at /docs/
#
# website goes to the top level; every other site to /<site>/. sites/<site>.txt lists what a site published, so a
# later publish removes the files it no longer has and never touches another site's or the crypto data. It refuses to
# overwrite a file no earlier publish of the same site wrote. It changes files only: review, commit and push after.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
[[ $# -eq 2 && $1 =~ ^[a-z0-9-]+$ && -d $2 ]] || { sed -n '2,10p' "$0"; exit 2; }
site=$1 src=$(cd "$2" && pwd) list=sites/$1.txt
[[ -f $src/index.html ]] || { echo "publish: $src has no index.html" >&2; exit 1; }
[[ $site == website ]] && dest= || dest=$site/
new=$(cd "$src" && find . -type f ! -name .DS_Store | sed "s#^\./#$dest#" | LC_ALL=C sort)
touch "$list"
clash=$(comm -23 <(echo "$new") <(LC_ALL=C sort "$list") | while IFS= read -r f; do
  git ls-files --error-unmatch -- ":(literal)$f" >/dev/null 2>&1 && echo "$f"; done || true)
[[ -z $clash ]] || { echo "publish: these files belong to something else:"; echo "$clash"; exit 1; } >&2
comm -13 <(echo "$new") <(LC_ALL=C sort "$list") | while IFS= read -r f; do rm -f -- "$f"; done
mkdir -p "./$dest" && rsync -a --exclude .DS_Store "$src/" "./$dest"
echo "$new" >"$list"
echo "publish: $site, $(echo "$new" | wc -l | tr -d ' ') files at /$dest"
