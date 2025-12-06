# Xeno FDE – Shopify Multi-tenant Ingestion & Insights

Tech stack:
- Backend: Node.js, Express, Sequelize, MySQL
- Frontend: React (Vite), Recharts
- Auth: JWT
- Multi-tenancy: row-level via `tenantId` on all core models
- Sync: manual endpoint + hourly cron

## Setup

### Backend

```bash
cd backend
cp .env.example .env
# update DB + JWT values
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Flow

1. Register a tenant + user via frontend (`Register Tenant`).
2. Configure Shopify domain + Admin API access token in Tenant Setup.
3. Trigger `Sync Now` or wait for scheduled sync.
4. Open dashboard to view:
   - Total customers, orders, revenue
   - Orders & revenue by date (filter by date range)
   - Top 5 customers by spend
