#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
GLOBIGNORE=scripts/figures/figstyle.py:scripts/figures/figure_output.py
exec bash node_modules/@quadriviumpress/myst-tools/check-figures.sh scripts/figures/*.py
