# bgmi_backend

Lightweight Express + Mongoose backend scaffold for BGMI project.

Setup

1. Copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
2. Install dependencies:

```bash
npm install
```

3. Run in dev mode:

```bash
npm run dev
```

Seed products:

```bash
npm run seed:products
```

API

- `GET /api/health` — basic health check
- `POST /api/auth/register` — register { email, password, name }
- `POST /api/auth/login` — login { email, password }
- `GET /api/products` — list active products
- `POST /api/forms` — create form submission
- `POST /api/results/generate/:formId` — generate result for a form
- `POST /api/checkout/create-order` — create an order
- `POST /api/checkout/mock-pay/:orderId` — mock payment (rate-limited)
