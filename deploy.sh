#!/usr/bin/env bash
set -euo pipefail

docker compose up -d --build web
docker image prune -f
