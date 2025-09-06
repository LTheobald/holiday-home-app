# Holiday Home App — Next.js 15.5 + Auth0 v4.9 + Postgres 17 + Pulumi + pnpm

- **Next.js 15.5** (App Router) + TypeScript
- **Auth0 v4.9** (server-first; built-in `/auth/*` routes via middleware)
- **PostgreSQL 17** (Docker & Pulumi RDS)
- **Prisma 6.15**
- **TailwindCSS 3.4** with **PostCSS** as explicit dependency
- **Docker** (Alpine + OpenSSL) and `docker-compose` for local Postgres
- **Pulumi YAML** infra skeleton (VPC, RDS 17, ECR, ECS Fargate + ALB)
- **GitHub Actions** CI/CD (pnpm, lint/test, SonarCloud, ECR, ECS)
- Accessible UI with dark/light toggle

## Quick start
```bash
pnpm i
cp .env.example .env.local
docker compose up -d db
pnpm prisma:generate
pnpm prisma:migrate:dev
pnpm dev
```
Open http://localhost:3000

### Auth (Auth0 v4.9)
- Create a **Regular Web Application** in Auth0.
- `.env.local` variables:

  - `AUTH0_DOMAIN`, `AUTH0_CLIENT_ID`, `AUTH0_CLIENT_SECRET`, `AUTH0_SECRET`, `APP_BASE_URL` (e.g. http://localhost:3000)

- Allowed URLs in Auth0:

  - Callback: `http://localhost:3000/auth/callback`

  - Logout: `http://localhost:3000`

- Use `<a href="/auth/login">` and `<a href="/auth/logout">` for auth.


### Database
- Local DB: `docker compose up -d db` (Postgres **17**)

- Migrate: `pnpm prisma:migrate:dev`

- Seed: `pnpm db:seed`


## CI/CD
- Push to `main` → lint, test, SonarCloud, build & push image (ECR), deploy (ECS).

- Required GitHub Secrets: `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`, `ECR_REPOSITORY`, `ECS_CLUSTER`, `ECS_SERVICE`, `ECS_TASK_DEFINITION`, `SONAR_TOKEN`.


## Pulumi (YAML)
`infra/` includes a minimal skeleton. Configure and run:

```bash
pulumi stack init dev

pulumi config set aws:region eu-west-1

pulumi config set holiday:rdsUsername postgres

pulumi config set --secret holiday:rdsPassword <strong-password>

pulumi config set holiday:dbName holiday

pulumi config set holiday:ecrRepository holiday-home

pulumi config set holiday:ecsDesiredCount 1

pulumi up

```

**RDS** is set to Postgres **17**; tighten security groups before production.
