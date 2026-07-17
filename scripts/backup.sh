#!/bin/sh
set -eu

umask 077
project_root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
backup_dir="$project_root/backups"
timestamp=$(date -u +%Y%m%dT%H%M%SZ)
database_tmp="$backup_dir/database-$timestamp.dump.tmp"
database_file="$backup_dir/database-$timestamp.dump"
media_tmp="$backup_dir/media-$timestamp.tar.gz.tmp"
media_file="$backup_dir/media-$timestamp.tar.gz"

command -v docker >/dev/null 2>&1 || { echo "Docker is required." >&2; exit 1; }
mkdir -p "$backup_dir"
cd "$project_root"

docker compose exec -T postgres sh -c 'pg_dump --format=custom --no-owner --no-acl --username="$POSTGRES_USER" "$POSTGRES_DB"' > "$database_tmp"
test -s "$database_tmp" || { echo "Database backup is empty." >&2; exit 1; }
mv "$database_tmp" "$database_file"

docker compose --profile tools run --rm --no-deps --entrypoint sh cms-tools -c 'tar -C /app/cms/media -czf - .' > "$media_tmp"
test -s "$media_tmp" || { echo "Media backup is empty." >&2; exit 1; }
mv "$media_tmp" "$media_file"

if command -v sha256sum >/dev/null 2>&1; then
  (cd "$backup_dir" && sha256sum "$(basename "$database_file")" "$(basename "$media_file")" > "checksums-$timestamp.txt")
else
  (cd "$backup_dir" && shasum -a 256 "$(basename "$database_file")" "$(basename "$media_file")" > "checksums-$timestamp.txt")
fi
echo "Created $database_file"
echo "Created $media_file"
