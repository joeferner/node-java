#!/usr/bin/env sh
# Runs on the host before the dev container is created.
set -eu
# Bind mount sources must exist, or Docker creates them as root-owned
# directories (and a directory in place of the ~/.claude.json file).
mkdir -p "$HOME/.ssh" "$HOME/.config/gh" "$HOME/.claude"
touch "$HOME/.claude.json"
