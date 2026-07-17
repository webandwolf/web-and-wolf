#!/bin/sh
set -eu

usage() {
  echo "Usage: $0 <database.dump> <media.tar.gz> --confirm-replace-web-and-wolf" >&2
  exit 2
}

test "$#" -eq 3 || usage
database_file=$1
media_file=$2
confirmation=$3
test "$confirmation" = "--confirm-replace-web-and-wolf" || usage
test -f "$database_file" && test -s "$database_file" || { echo "Database dump is missing or empty." >&2; exit 1; }
test -f "$media_file" && test -s "$media_file" || { echo "Media archive is missing or empty." >&2; exit 1; }
command -v docker >/dev/null 2>&1 || { echo "Docker is required." >&2; exit 1; }

project_root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
database_file=$(CDPATH= cd -- "$(dirname -- "$database_file")" && pwd)/$(basename -- "$database_file")
media_file=$(CDPATH= cd -- "$(dirname -- "$media_file")" && pwd)/$(basename -- "$media_file")
cd "$project_root"

echo "Stopping public and CMS services before restore..."
docker compose stop caddy cms
docker compose exec -T postgres sh -c 'psql --username="$POSTGRES_USER" --dbname="$POSTGRES_DB" --set=ON_ERROR_STOP=1 -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public;"'
docker compose exec -T postgres sh -c 'pg_restore --exit-on-error --no-owner --no-acl --username="$POSTGRES_USER" --dbname="$POSTGRES_DB"' < "$database_file"

docker compose --profile tools run --rm --no-deps --entrypoint sh cms-tools -c 'find /app/cms/media -mindepth 1 -maxdepth 1 -exec rm -rf -- {} +'
docker compose --profile tools run --rm --no-deps -v "$media_file:/restore/media.tar.gz:ro" --entrypoint sh cms-tools -c 'tar -C /app/cms/media -xzf /restore/media.tar.gz'

docker compose up -d cms caddy
echo "Restore complete. Run the verification checks in docs/operations.md."
