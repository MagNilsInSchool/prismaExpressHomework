# PrismaStart — Users API

Small Express + Prisma example app to manage users (Postgres).  
Server listens on port 1338 by default.

## Quick overview

- Tech: Node, TypeScript, Express, Prisma, Postgres, Zod
- Prisma model: User { id, name, email (unique), languages (string[]), age }
- Routes are mounted under `/users`

<br>

# Install

From project root (Windows):

```sh
npm install
```

Create a `.env` with `DATABASE_URL` pointing to your Postgres DB.

## Migrate & Seed

Run migrations (deployed):

```sh
npx prisma migrate deploy
```

Generate client:

```sh
npx prisma generate
```

Seed (project uses a TypeScript seed script):

```sh
npx ts-node prisma/seed.ts
# or if configured via prisma:
npx prisma db seed
```

## Run (dev)

```sh
npm run dev
```

This uses `nodemon server.ts`. Server logs to console: `Server is running on port: 1338`.

## API

All responses use consistent success/error shapes via utils/responses.

- GET http://localhost:1338/users  
  Return all users (ordered by id).

- POST http://localhost:1338/users  
  Create a user. Body validated with Zod (see `schemas/userSchema.ts`).

- DELETE http://localhost:1338/users  
  Delete users under 18.

- GET http://localhost:1338/users/:language  
  Filter users by language.

- PUT http://localhost:1338/users/:id <br>
  Partial updates supported. Use `userUpdateSchema` which requires at least one field.

- DELETE http://localhost:1338/users/:id  
  Delete a user.

## Validation & Errors

- Input validation: Zod schemas in `schemas/`
- Errors formatted in `utils/responses/handleErrorResponse.ts`
- Prisma errors (unique constraint, not found) are mapped to proper HTTP statuses.

## Useful files

- `server.ts` — app entry
- `routes/usersRoute.ts` — routes
- `controllers/usersController.ts` — handlers
- `prisma/schema.prisma` — schema
- `prisma/seed.ts` — seed data
- `schemas/userSchema.ts` — Zod validation
- `utils/responses/*` — success/error formatting
