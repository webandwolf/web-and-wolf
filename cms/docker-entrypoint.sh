#!/bin/sh
set -eu

# Seed and restore jobs intentionally run as root so they can recover archives
# from any VPS. Normalize this service's mounted media volume, then run Payload
# without root privileges.
mkdir -p /app/cms/media
chown -R nextjs:nodejs /app/cms/media

exec su-exec nextjs:nodejs "$@"
