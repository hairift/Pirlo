#!/usr/bin/env bash

set -euo pipefail

cd "$(dirname "$0")/../bin"
bundle=Pirlo.app
icon="$bundle"/$'Icon\r'
saved=.pirlo-dev-icon

if [[ ! -d "$bundle" || -L "$bundle" ]]; then
  exit 0
fi

if [[ "$1" == prepare && -f "$icon" ]]; then
  xcrun SetFile -a c "$bundle"
  mv -f "$icon" "$saved"
elif [[ "$1" == restore && -f "$saved" && ! -e "$icon" ]]; then
  if [[ "$(plutil -extract PirloRestoreDevIcon raw -o - "$bundle/Contents/Info.plist")" == true ]]; then
    mv "$saved" "$icon"
    xcrun SetFile -a C "$bundle"
  fi
fi
