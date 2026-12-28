#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
GLOBIGNORE=figstyle.py:scripts/figures/figstyle.py
exec bash node_modules/@quadriviumpress/myst-tools/check-figures.sh scripts/figures/*.py
