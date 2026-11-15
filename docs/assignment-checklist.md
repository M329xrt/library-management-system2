# Assignment Requirement Checklist

| Assignment requirement | Implemented in |
|---|---|
| Genre create, list, read-one, update and delete | `api/src/genres/genres.controller.ts`, `genres.service.ts`, `genres.module.ts` |
| Genre create/update validation | `api/src/genres/dto/create-genre.dto.ts`, `update-genre.dto.ts` |
| Book DTO validation for title, author, ISBN, totalCopies and genreId | `api/src/books/dto/create-book.dto.ts`, `update-book.dto.ts` |
| GET /books reads genreId, search, page and limit from query | `api/src/books/books.controller.ts`, `books-query.dto.ts` |
| Prisma genre filter, title/author search, skip/take pagination | `api/src/books/books.service.ts` |
| Register/login endpoints and bcrypt password hashing | `api/src/auth/auth.controller.ts`, `auth.service.ts` |
| JWT strategy verifies JWT_SECRET | `api/src/auth/jwt.strategy.ts` |
| JWT auth guard | `api/src/auth/jwt-auth.guard.ts` |
| Roles decorator and guard | `api/src/auth/roles.decorator.ts`, `roles.guard.ts` |
| Librarian-only book create/update/delete | `api/src/books/books.controller.ts` |
| Global ValidationPipe and CORS | `api/src/main.ts` |
| Postman request for every API endpoint | `docs/postman_collection.json` |

## Manual acceptance test

1. Register a patron and confirm the response includes an access token.
2. Log in with the seeded librarian account and copy its access token.
3. Call `GET /genres` and `GET /books?page=1&limit=5&search=clean`.
4. Call `POST /books` without a token: expect HTTP 401.
5. Call `POST /books` with a patron token: expect HTTP 403.
6. Call `POST /books` with the librarian token and a valid body: expect HTTP 201.
7. Use the returned book ID to test `GET /books/:id`, `PATCH /books/:id` and `DELETE /books/:id`.
8. Test all five genre endpoints. Deleting a genre that still has books should return HTTP 409 to protect the foreign-key relationship.
