#!/bin/bash
# The site's nightly data job, run by com.jacklabbe.site-data on the Mac mini. See README.md next to this file.
# Each step runs even if an earlier one fails, and the job exits 1 if any step failed.
set -uo pipefail
cd "$(dirname "$0")/../.."

failed=0
say() { echo "[site-data] $(date '+%F %T') $*"; }

say "GitHub contributions and repos"
# gh's login on this Mac supplies the token; it goes to the pipeline in the environment, not on the command line.
if GH_PAT="$(gh auth token)" GITHUB_TOKEN="" pnpm --filter @jacklabbe/pipeline exec tsx src/run.ts; then
    for file in graph projects meta; do
        pnpm --filter @jacklabbe/pipeline exec wrangler r2 object put "jacklabbe-data/$file.json" \
            --file "output/$file.json" --content-type application/json --remote || failed=1
    done
else
    failed=1
fi

say "AI coding activity"
pnpm --filter @jacklabbe/pipeline ai-activity --upload || failed=1

# The site reads this data when it builds, so rebuild it. Until the redesign is on master, master's site isn't the
# one that reads this data, so don't deploy it.
if git cat-file -e origin/master:pipeline/nightly/run.sh 2>/dev/null; then
    say "Deploy the site"
    gh workflow run deploy-site.yml --repo j-labbe/website-v2 --ref master || failed=1
else
    say "Skip the deploy: master doesn't have this job yet"
fi

say "Done (failed=$failed)"
exit "$failed"
