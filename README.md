# Driving School AI — Minimal Monorepo (Angular + NestJS + Azure)

Monorepo with:
- **apps/api** — NestJS API + Agent (Azure OpenAI primary, OpenAI fallback)
- **apps/web** — Angular minimal chat UI
- **infra** — Docker MSSQL
- **packages/shared** — shared types

## Quick Start

### 1) Install
```bash
pnpm i
cp .env.example .env
```

### 2) Start MSSQL (local)
```bash
docker compose -f infra/docker-compose.yml up -d
```

### 3) Run API
```bash
pnpm dev:api
```

### 4) Run Web
```bash
pnpm dev:web
```

API: http://localhost:4000  
Web: http://localhost:4200

## Configure LLM
Prefer **Azure OpenAI** on Azure:
- AZURE_OPENAI_ENDPOINT
- AZURE_OPENAI_API_KEY
- AZURE_OPENAI_DEPLOYMENT (e.g., gpt-4o-mini)
- AZURE_OPENAI_API_VERSION

Fallback to OpenAI with:
- OPENAI_API_KEY
- OPENAI_MODEL

## Next Steps
- Replace `synchronize: true` with migrations.
- Add role-based auth (OTP + JWT).
- Implement slot generator & policy checks (lead time, cancel windows).
- Add Stripe checkout → entitlements.
- Add Azure AI Search for FAQs.
