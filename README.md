# Holiday Home App — pnpm + Postgres + Pulumi (YAML)

- Next.js 14 (App Router) + TypeScript
- Auth0 login (roles: `owner`, `guest`)
- PostgreSQL via Prisma ORM
- Dockerized dev/prod; docker-compose spins up Postgres
- Pulumi **YAML** program provisions AWS (VPC, RDS Postgres, ECR, ECS Fargate)
- GitHub Actions CI/CD with pnpm + SonarCloud

## Quick start (local)

```bash
pnpm i
cp .env.example .env.local   # fill in Auth0 values
docker compose up -d db      # start Postgres
pnpm prisma:generate
pnpm prisma:migrate:dev      # create tables
pnpm dev
```
Open http://localhost:3000

### Seed (optional)
```bash
pnpm db:seed
```

## CI/CD
- Push to `main`:
  - Lint & test
  - SonarCloud scan (set `SONAR_TOKEN` secret)
  - Build image, push to **ECR**, deploy to **ECS**
  - Run DB migrations (`prisma migrate deploy`) in a one-off task (see workflow step to wire in)

### Required GitHub Secrets
`AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`, `ECR_REPOSITORY`, `ECS_CLUSTER`, `ECS_SERVICE`, `ECS_TASK_DEFINITION`, `SONAR_TOKEN`

## Pulumi (YAML)
1. Install Pulumi and log in.
2. `cd infra`
3. `pulumi stack init dev`
4. Set config:
   ```bash
   pulumi config set aws:region eu-west-1
   pulumi config set holiday:rdsUsername postgres
   pulumi config set --secret holiday:rdsPassword <strong-password>
   pulumi config set holiday:dbName holiday
   pulumi config set holiday:ecrRepository holiday-home
   pulumi config set holiday:ecsDesiredCount 1
   ```
5. `pulumi up`

Outputs include the **RDS endpoint** and **ECS service URL**. Set `DATABASE_URL` for the app using the RDS endpoint.

> Note: The YAML program is a sensible baseline. Feel free to adjust instance sizes, subnets, and sg rules per cost/perf needs.
