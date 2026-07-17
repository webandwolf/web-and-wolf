# Operations and deployment

## Local development with Herd

Herd remains the public frontend entry point at `http://web-and-wolf.test`. Vite runs on port 3000 and proxies `/api` to Payload on `127.0.0.1:3001`, so the browser remains same-origin.

The installed local runtime is Colima with the Docker CLI and Compose plugin. It runs in its own lightweight Linux VM and does not install a host PostgreSQL daemon, claim ports 80/443, or modify Herd's Nginx/PHP services. Start it only when this site needs its CMS stack:

```sh
colima start --cpu 2 --memory 4 --disk 20
docker compose -f docker-compose.yml -f docker-compose.herd.yml up -d postgres cms
```

The Herd-only override binds Payload to loopback port 3001. PostgreSQL remains private to Compose. Keep the existing additive proxy:

```sh
herd proxy --secure cms.web-and-wolf.test http://127.0.0.1:3001
```

When Web & Wolf work is finished, stop only this stack and optionally the VM:

```sh
docker compose -f docker-compose.yml -f docker-compose.herd.yml stop
colima stop
```

Neither command stops or reconfigures Herd or any Laravel site.

Payload needs PostgreSQL. Either run the Compose database or provide a local PostgreSQL 15+ database, then:

```sh
cp cms/.env.example cms/.env
npm install
npm --prefix cms install
npm run dev:cms
```

In a second terminal, keep the existing Herd/Vite site running:

```sh
npm run dev
```

Optional direct Admin hostname:

```sh
herd proxy --secure cms.web-and-wolf.test http://127.0.0.1:3001
```

The Admin UI is then `https://cms.web-and-wolf.test/admin`. Herd redirects the HTTP hostname to HTTPS, and Payload redirects the CMS root to `/admin`. This Herd command applies only to this hostname and does not alter another Herd project. Without the Herd proxy, use `http://127.0.0.1:3001/admin` and set `PAYLOAD_PUBLIC_SERVER_URL` to match before rebuilding the CMS.

## Complete Compose stack

1. Install Docker Engine/Desktop or another Docker-compatible runtime.
2. Copy `.env.example` to `.env`.
3. Replace the database password and Payload secret. Keep `DATABASE_URL` synchronized with the database values.
4. For production, set `PAYLOAD_PUBLIC_SERVER_URL`, `FRONTEND_ORIGINS`, and `PUBLIC_HTTP_PORT` to their real values.

```sh
cp .env.example .env
docker compose build
docker compose up -d postgres
docker compose --profile tools run --rm cms-tools npm run migrate
ALLOW_SEED=true docker compose --profile tools run --rm -e ALLOW_SEED=true cms-tools npm run seed
docker compose up -d
docker compose ps
```

The CMS also receives the tracked migrations as `prodMigrations`, so a long-running production container applies pending migrations during initialization. Running the explicit migration command before a deployment remains preferable because it fails before traffic shifts.

Local URLs with the example environment:

- Public site: `http://localhost:8080`
- Admin: `http://localhost:8080/admin`
- Public REST: `http://localhost:8080/api`

## Seed safety

The seed refuses to run unless `ALLOW_SEED=true` is set for that command. Media upserts by hidden `seedKey`; services and legal pages upsert by slug; globals update in place. Ordering, alternative text, focal/object position, drafts, and published state are deterministic. Existing editors are not overwritten. An initial admin is created only when both `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` are provided and that email does not exist.

Never leave `ALLOW_SEED=true` in a production environment after the operation.

## Migration workflow

After changing a collection or global:

```sh
npm run cms:types
npm run cms:migrate:create -- descriptive_change_name
npm run check
```

Review both the generated TypeScript migration and snapshot JSON. Commit them with the schema and generated type changes. Do not mix Payload development push mode and migrations against the same database. Apply migrations to a clean disposable database and a restored backup before production.

## VPS deployment

1. Clone the repository.
2. Restore `.env` from the secret manager or host backup.
3. Restore PostgreSQL and media if migrating an existing site.
4. Replace `ops/Caddyfile` with the production example/domain or mount a host-specific Caddyfile.
5. Build the images.
6. Run tracked migrations.
7. Start the stack and verify `/health`, `/api/globals/site-settings`, `/`, `/privacy`, `/tos`, and `/admin`.

The Caddy service is the only public container. PostgreSQL has no host port. Payload and the static frontend are reachable only on the Compose network.

## Backup

With the stack running:

```sh
./scripts/backup.sh
```

It creates a PostgreSQL custom-format dump, a compressed media-volume archive, and SHA-256 checksums under ignored `backups/`. Copy all three to encrypted off-host storage. Test restores regularly; an untested backup is not a recovery plan.

## Restore

Restore replaces the target database schema and media volume. Verify the exact files and target host first, take a fresh backup, then use the required confirmation flag:

```sh
./scripts/restore.sh backups/database-YYYYMMDDTHHMMSSZ.dump backups/media-YYYYMMDDTHHMMSSZ.tar.gz --confirm-replace-web-and-wolf
```

Afterward:

```sh
docker compose --profile tools run --rm cms-tools npm run migrate
docker compose up -d
curl --fail http://localhost:8080/health
curl --fail http://localhost:8080/api/globals/site-settings?depth=0
```

For local Herd work, reapply the loopback-only override after a restore so the existing `cms.web-and-wolf.test` proxy can reach Payload again:

```sh
docker compose -f docker-compose.yml -f docker-compose.herd.yml up -d cms caddy
```

## Host migration checklist

1. Copy or clone Git-tracked frontend, CMS schemas, migrations, proxy files, and scripts.
2. Restore the PostgreSQL custom dump.
3. Restore the `cms_media` archive (or transfer the future S3-compatible bucket).
4. Restore environment variables; generate new host-specific secrets if appropriate.
5. Build images and run tracked migrations.
6. Start Compose and run the verification checklist.
7. Switch DNS only after the new host passes smoke, content, upload, and persistence tests.

## Security notes

- Never put Payload secrets, database credentials, or admin tokens in a `VITE_` variable.
- Browser requests are anonymous, published-only GETs with `credentials: omit`.
- Keep `FRONTEND_ORIGINS` to the exact expected origins.
- Terminate production TLS at Caddy, set `PAYLOAD_PUBLIC_SERVER_URL` to the public `https://` CMS origin so authentication cookies remain secure, and use a long random `PAYLOAD_SECRET`.
- Configure SMTP before relying on password-reset email; without an adapter, Payload logs email to the server console.
- Review `npm audit --omit=dev` during dependency upgrades; do not force incompatible Payload/Next updates.

Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM_ADDRESS`, and `SMTP_FROM_NAME` to enable the optional Nodemailer adapter. Leave `SMTP_HOST` empty only in local environments where console delivery is acceptable.

The CMS pins fixed transitive DOMPurify and PostCSS releases with npm overrides. The July 17, 2026 production audit still reports five moderate entries along one dependency chain: Payload PostgreSQL → Drizzle Kit → the retired esbuild-kit loader → esbuild 0.18.20. npm reports no available fix. This code never starts the esbuild development server in production; keep Payload current and remove the override note when its PostgreSQL adapter updates that toolchain.
