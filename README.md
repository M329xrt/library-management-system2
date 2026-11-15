# Library Management System — Backend Core

A REST API built with NestJS, Prisma 7 and PostgreSQL. It includes genre CRUD, a searchable and paginated book catalogue, password-based registration/login, JWT authentication and librarian-only book mutations.

## Requirements

- Node.js 20.19+ (or a current supported LTS release)
- npm
- PostgreSQL database (local PostgreSQL or Neon)

## Setup (Windows PowerShell)

```powershell
cd api
npm install
Copy-Item .env.example .env
```

Edit `api/.env` and set real values. Do not commit `.env` or share its contents:

```env
DATABASE_URL="your-postgresql-connection-string"
JWT_SECRET="a-long-random-secret"
LIBRARIAN_PASSWORD="a-strong-librarian-password"
PORT=3000
```

Generate a strong JWT secret and librarian password locally. Keep both private.

## Database setup

```powershell
npm run prisma:generate
npm run prisma:status
npx prisma migrate deploy
npm run prisma:seed
```

The migration adds `Book.totalCopies` and `User.passwordHash` while preserving existing rows. The seed creates four genres, fifteen sample books and the `librarian@example.com` account when `LIBRARIAN_PASSWORD` is configured. The seed uses upserts and can be rerun; it resets the seeded librarian password to the current `.env` value.

If you are developing a brand-new database and need to create a migration from schema changes, use `npm run prisma:migrate` and provide a migration name when prompted. For the submitted project, use the committed migrations with `npx prisma migrate deploy`.

## Start the API

```powershell
npm run start:dev
```

Base URL: `http://localhost:3000`

## Endpoints

### Authentication

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/auth/register` | Register a patron; password is bcrypt-hashed and a JWT is returned |
| POST | `/auth/login` | Verify credentials and return a JWT |

Registration always creates a `PATRON`. The public API does not allow users to self-assign the `LIBRARIAN` role.

### Genres

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/genres` | Create a genre |
| GET | `/genres` | List genres and book counts |
| GET | `/genres/:id` | Get a genre and its books |
| PATCH | `/genres/:id` | Update a genre |
| DELETE | `/genres/:id` | Delete a genre (blocked while books still reference it) |

### Books

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| GET | `/books` | List, filter, search and paginate books | Public |
| GET | `/books/:id` | Get one book | Public |
| POST | `/books` | Create a book | LIBRARIAN JWT |
| PATCH | `/books/:id` | Update a book | LIBRARIAN JWT |
| DELETE | `/books/:id` | Delete a book | LIBRARIAN JWT |

`GET /books` query parameters:

- `genreId`: filter by numeric genre ID
- `search`: case-insensitive match against title or author
- `page`: page number (default 1)
- `limit`: page size (default 10, maximum 100)

Example: `/books?genreId=2&search=clean&page=1&limit=5`

The response contains `data` and `meta` (`total`, `page`, `limit`, `totalPages`).

## Authorization

1. Log in as `librarian@example.com` using the password in `LIBRARIAN_PASSWORD`.
2. Copy `access_token` from the response.
3. For book POST/PATCH/DELETE requests, add `Authorization: Bearer YOUR_TOKEN`.
4. A missing/invalid token returns 401. A valid patron token returns 403 for librarian-only operations.

## Validation and security

- Global `ValidationPipe` uses `whitelist`, `transform` and `forbidNonWhitelisted`.
- DTOs validate all create/update fields for books and genres.
- Passwords are hashed with bcrypt (12 salt rounds); plaintext passwords are never returned or stored.
- JWTs are signed and verified with `JWT_SECRET` and expire after one day.
- CORS is enabled in the Nest application.
- The librarian role is assigned only by the seed process, not by public registration.

## Postman

Import `docs/postman_collection.json` into Postman. Set the collection variable `baseUrl` to `http://localhost:3000`. Run **Login librarian**, copy `access_token` into the `librarianToken` collection variable, then run the protected book create/update/delete requests. The create-book sample uses an example ISBN; change it if your database already contains it.

## Build

```powershell
npm run build
```

## Project layout

```text
library-system/
├── api/
│   ├── prisma/                 # Prisma schema, migrations and seed
│   ├── src/
│   │   ├── auth/               # Register, login, JWT and roles
│   │   ├── books/              # Book CRUD, search and pagination
│   │   ├── genres/             # Genre CRUD
│   │   ├── prisma/             # Global Prisma service/module
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── .env.example
└── docs/
    └── postman_collection.json
```
