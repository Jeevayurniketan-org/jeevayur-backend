# Jeevayurniketan Backend Service

Production backend API for **Jeevayurniketan Ayurveda & Psychotherapy**, built with Node.js, Express, TypeScript, and Prisma ORM. It powers appointment scheduling, clinical patient records, yoga timetable management, treatment & media gallery management, transactional email notifications, and Doctor Portal authentication.

---

## Architecture & Tech Stack

- **Runtime & Framework:** Node.js (v20+), Express 5, TypeScript
- **Architecture:** Clean Architecture (`domain`, `application`, `infrastructure`, `presentation`) with dependency injection (`tsyringe`)
- **Database & ORM:** Prisma ORM (`@prisma/client`) with Turso (`@prisma/adapter-libsql` / `@libsql/client`)
- **Authentication & Security:**
  - HTTP-only JWT access & refresh cookie sessions (`jsonwebtoken`)
  - Role-based access control (`doctor`, `admin`) across all administrative routes
  - Zod schema validation on request payloads and query parameters
  - Request rate limiting and strict CORS origin enforcement
- **Media Storage:** Backblaze B2 S3-compatible object storage (`@aws-sdk/client-s3`) with in-memory multipart upload handling (`multer`, 2 MB image limit)
- **Email Delivery:** Brevo Transactional Email API

---

## Repository Structure

```text
├── prisma/
│   └── schema.prisma                  # Database schema (User, Session, Appointment, Patient, GalleryItem, YogaSession, SocialLink)
├── diploy/
│   └── nginx/
│       └── jeevayur-backend.conf      # Production Nginx reverse proxy configuration
└── src/
    ├── app/                           # Express application factory & root router
    ├── config/                        # Environment & runtime configuration
    ├── domain/                        # Core entities, domain errors, repository contracts
    ├── application/                   # Use cases, request/response DTOs, domain helpers
    ├── infrastructure/                # Prisma repositories, mappers, DI setup, B2 & Brevo services
    ├── presentation/                  # Controllers, routes, Zod validators, route types
    └── shared/                        # Middlewares (auth, role, rate-limit, upload, error-handler), constants, logger
```

---

## Prerequisites

- **Node.js** v20 or later & **npm**
- **Turso** database URL & auth token (or compatible libSQL/SQLite URL)
- **Backblaze B2** bucket and application key credentials
- **Brevo** API key and verified sender email

---

## Installation & Build

```bash
npm install
npm run build
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run build` | Generates Prisma Client and compiles TypeScript to `dist/` |
| `npm start` | Starts the compiled production server (`node dist/server.js`) |
| `npm run typecheck` | Runs TypeScript type checking without emitting files |
| `npm run dev` | Starts the development watcher (`tsx watch src/server.ts`) |
| `npm run db:sync` | Syncs Prisma schema and regenerates Prisma Client |

---

## Environment Configuration

Configure the following environment variables in `.env` (for VPS) or your hosting provider's dashboard (do **not** commit `.env` to version control):

```env
PORT=7000
NODE_ENV=production

CORS_ORIGIN=<frontend-origin-url>
FRONTEND_URL=<frontend-origin-url>

DATABASE_URL=libsql://<database-host>
TURSO_AUTH_TOKEN=<database-auth-token>

AUTH_TOKEN_SECRET=<strong-random-secret>
ACCESS_TOKEN_SECRET=<strong-random-secret>
REFRESH_TOKEN_SECRET=<strong-random-secret>
COOKIE_SECRET=<strong-random-secret>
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

BREVO_API_KEY=<brevo-api-key>
BREVO_SENDER_EMAIL=<verified-sender-email>
BREVO_SENDER_NAME="<clinic-sender-name>"
CLINIC_EMAIL=<clinic-contact-email>
CLINIC_PHONE="<clinic-contact-phone>"

B2_ENDPOINT=<b2-s3-endpoint-url>
B2_REGION=<b2-region>
B2_BUCKET_NAME=<b2-bucket-name>
B2_KEY_ID=<b2-key-id>
B2_APPLICATION_KEY=<b2-application-key>
```

> **Cross-Domain Cookie Note:** When the frontend and backend are hosted on different domains over HTTPS, `AUTH_COOKIE_SECURE=true` and `AUTH_COOKIE_SAME_SITE=none` are required.

---

## API Access & Security Model

- **Public Endpoints:**
  - `GET /api/health`
  - `GET /api/treatments`, `GET /api/treatments/faqs`
  - `GET /api/yoga`, `GET /api/yoga/:id`
  - `GET /api/gallery`, `GET /api/gallery/images/*key`
  - `GET /api/social-links`
  - `POST /api/appointments` (public consultation request submission)
  - `POST /api/auth/login`, `POST /api/auth/refresh`, `POST /api/auth/logout`, `POST /api/auth/forgot-password`, `GET /api/auth/verify-reset-token`, `POST /api/auth/reset-password`
- **Authenticated User Endpoints (`authMiddleware`):**
  - `GET /api/auth/me`, `PUT /api/auth/me`, `PUT /api/auth/profile`
  - `GET /api/auth/sessions`, `DELETE /api/auth/sessions/:sessionId`
- **Doctor & Admin Endpoints (`authMiddleware` + `roleMiddleware('doctor', 'admin')`):**
  - `GET /api/doctor/dashboard`
  - `GET /api/appointments`, `PATCH /api/appointments/:id/status`
  - `GET /api/patients`, `POST /api/patients`, `PATCH /api/patients/:id/status`, `PUT /api/patients/:id/status`
  - `POST /api/gallery`, `POST /api/gallery/reset-defaults`, `PUT /api/gallery/:id`, `DELETE /api/gallery/:id`
  - `POST /api/yoga`, `PUT /api/yoga/:id`, `DELETE /api/yoga/:id`
  - `POST /api/social-links`, `PUT /api/social-links`, `PUT /api/social-links/:id`, `DELETE /api/social-links/:id`

---

## Production Deployment (Linux VPS + PM2 + Nginx)

1. **Install & Build:**
   ```bash
   npm install
   npm run build
   ```
2. **Start & Persist Process with PM2:**
   ```bash
   pm2 start dist/server.js --name jeevayur-backend
   pm2 save
   ```
3. **Configure Nginx Reverse Proxy:**
   - Copy `diploy/nginx/jeevayur-backend.conf` to `/etc/nginx/sites-available/jeevayur-backend`.
   - Enable the site in `/etc/nginx/sites-enabled/`, verify with `sudo nginx -t`, and reload Nginx (`sudo systemctl reload nginx`).
   - Terminate TLS/HTTPS via Certbot (Let's Encrypt) or Cloudflare in front of Nginx.
