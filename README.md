# Jeevayurniketan Backend API

Clean-architecture Express + TypeScript backend powering **Jeevayurniketan Ayurveda & Psychotherapy** (appointments, patient records, yoga schedules, treatment & gallery management, doctor portal authentication, and email notifications).

## Tech Stack

- **Runtime & Framework:** Node.js, Express 5, TypeScript
- **Architecture & DI:** Clean Architecture (`domain`, `application`, `infrastructure`, `presentation`) with `tsyringe` + `reflect-metadata`
- **Database & ORM:** Prisma ORM (`@prisma/client`) with Turso (`@prisma/adapter-libsql` / `@libsql/client`)
- **Validation & Security:** Zod request validation, HTTP-only JWT access & refresh cookies (`jsonwebtoken`), role-based access control (`doctor`, `admin`), rate limiting, and CORS
- **Media Storage:** Backblaze B2 S3-compatible storage (`@aws-sdk/client-s3`) with `multer` memory uploads (2 MB image limit)
- **Email:** Brevo Transactional Email API

## Project Structure

```text
src/
├── app/                # Express app setup and root router wiring
├── config/             # Environment configuration
├── domain/             # Entities, domain errors, repository interfaces
├── application/        # Use cases, DTOs (request/response), helpers
├── infrastructure/     # Prisma repositories, mappers, DI container, B2 & Brevo services
├── presentation/       # Controllers, routes, Zod validators, route types
└── shared/             # Middlewares (auth, role, rate-limit, upload, error-handler), constants, logger
prisma/
└── schema.prisma       # Database models (User, Session, Appointment, Patient, GalleryItem, YogaSession, SocialLink)
diploy/
└── nginx/
    └── jeevayur-backend.conf  # Nginx reverse proxy config (/etc/nginx/sites-available/jeevayur-backend)
```

## Scripts

```bash
npm install          # Installs dependencies and runs prisma generate
npm run dev          # Start development server with tsx watch
npm run build        # Run prisma generate && tsc -> dist/
npm run typecheck    # Type-check without emitting (tsc --noEmit)
npm start            # Start compiled production server (node dist/server.js)
npm run db:sync      # Sync local SQLite schema and regenerate Prisma client
```

## Environment Variables

Configure `.env` (or your hosting provider's environment variables):

```env
PORT=7000
NODE_ENV=production

CORS_ORIGIN=https://your-frontend-domain.com
FRONTEND_URL=https://your-frontend-domain.com

DATABASE_URL=libsql://<your-turso-db>.turso.io
TURSO_AUTH_TOKEN=<your-turso-token>

AUTH_TOKEN_SECRET=<strong-secret>
ACCESS_TOKEN_SECRET=<strong-secret>
REFRESH_TOKEN_SECRET=<strong-secret>
COOKIE_SECRET=<strong-secret>
ACCESS_TOKEN_EXPIRES_IN=7d
REFRESH_TOKEN_EXPIRES_IN=30d
AUTH_COOKIE_NAME=<session-cookie-name>
REFRESH_COOKIE_NAME=<refresh-cookie-name>
AUTH_COOKIE_HTTP_ONLY=true
AUTH_COOKIE_SECURE=true
AUTH_COOKIE_SAME_SITE=none
AUTH_COOKIE_PATH=/
AUTH_COOKIE_DOMAIN=
AUTH_COOKIE_SIGNED=false
AUTH_COOKIE_SESSION_MAX_AGE=86400000
AUTH_COOKIE_REMEMBER_ME_MAX_AGE=2592000000
REFRESH_COOKIE_MAX_AGE=2592000000

BREVO_API_KEY=<your-brevo-api-key>
BREVO_SENDER_EMAIL=<sender-email>
BREVO_SENDER_NAME="<your-sender-name>"
CLINIC_EMAIL=<clinic-email>
CLINIC_PHONE="<clinic-phone>"

B2_ENDPOINT=https://s3.<your-region>.backblazeb2.com
B2_REGION=<your-b2-region>
B2_BUCKET_NAME=<your-bucket-name>
B2_KEY_ID=<your-b2-key-id>
B2_APPLICATION_KEY=<your-b2-application-key>
```

## API Route Protection Summary

- **Public:** `GET /api/health`, `GET /api/treatments`, `GET /api/treatments/faqs`, `GET /api/yoga`, `GET /api/yoga/:id`, `GET /api/gallery`, `GET /api/gallery/images/*key`, `GET /api/social-links`, `POST /api/appointments`, and `/api/auth` login/refresh/logout/password-reset endpoints.
- **Authenticated (`authMiddleware`):** `GET /api/auth/me`, `PUT /api/auth/me`, `PUT /api/auth/profile`, `GET /api/auth/sessions`, `DELETE /api/auth/sessions/:sessionId`.
- **Doctor / Admin Only (`authMiddleware` + `roleMiddleware('doctor', 'admin')`):**
  - `GET /api/doctor/dashboard`
  - `GET /api/appointments`, `PATCH /api/appointments/:id/status`
  - `GET /api/patients`, `POST /api/patients`, `PATCH /api/patients/:id/status`, `PUT /api/patients/:id/status`
  - `POST /api/gallery`, `POST /api/gallery/reset-defaults`, `PUT /api/gallery/:id`, `DELETE /api/gallery/:id`
  - `POST /api/yoga`, `PUT /api/yoga/:id`, `DELETE /api/yoga/:id`
  - `POST /api/social-links`, `PUT /api/social-links`, `PUT /api/social-links/:id`, `DELETE /api/social-links/:id`

## VPS Deployment (Node.js + Nginx)

1. Build the project: `npm install && npm run build`
2. Run with PM2: `pm2 start dist/server.js --name jeevayur-backend`
3. Copy `diploy/nginx/jeevayur-backend.conf` to `/etc/nginx/sites-available/jeevayur-backend`, enable it in `sites-enabled`, test with `nginx -t`, and reload Nginx.
