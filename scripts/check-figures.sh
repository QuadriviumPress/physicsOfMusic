#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cp -a scripts images requirements-figures.txt "$work/"
original="$PWD/images"
cd "$work"
export MPLCONFIGDIR="$work/.matplotlib"

python3 - <<'PY'
from pathlib import Path
import matplotlib

[required] = [line.split("==")[1] for line in Path("requirements-figures.txt").read_text().splitlines()
              if line.startswith("matplotlib==")]
if matplotlib.__version__ != required:
    raise SystemExit(
        f"Matplotlib {required} is required for deterministic SVGs; found {matplotlib.__version__}. "
        "Install requirements-figures.txt first."
    )
PY

for script in scripts/figures/*.py; do
  [ "$(basename "$script")" = "figstyle.py" ] && continue
  python3 "$script"
done

if ! diff -qr "$original" images; then
  echo "Generated figures are stale. Regenerate them and commit the updated images." >&2
  exit 1
fi
echo "Generated figures match their committed outputs."
