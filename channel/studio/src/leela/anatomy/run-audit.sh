#!/bin/bash
# Build and run the anatomy audit (2026-11-21). Usage (from anywhere):
#   bash channel/studio/src/leela/anatomy/run-audit.sh audit old
#   bash channel/studio/src/leela/anatomy/run-audit.sh audit new --sex male --pose malasana
#   bash channel/studio/src/leela/anatomy/run-audit.sh audit gait --kind walk
#   bash channel/studio/src/leela/anatomy/run-audit.sh audit all --json /abs/path/out.json
#   bash channel/studio/src/leela/anatomy/run-audit.sh solve [--write]
# The bundle goes to channel/studio/out/anatomy/audit.cjs (build output, not committed).
set -e
STUDIO="$(cd "$(dirname "$0")/../../.." && pwd)"
cd "$STUDIO"
mkdir -p out/anatomy
./node_modules/.bin/esbuild src/leela/anatomy/cli.ts --bundle --platform=node --format=cjs --jsx=automatic --log-level=error --outfile=out/anatomy/audit.cjs
node out/anatomy/audit.cjs "$@"
