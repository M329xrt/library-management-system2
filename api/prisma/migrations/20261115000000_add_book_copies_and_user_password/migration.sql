-- Add inventory count and password hash support without overwriting existing data.
ALTER TABLE "Book" ADD COLUMN IF NOT EXISTS "totalCopies" INTEGER NOT NULL DEFAULT 1;
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "passwordHash" TEXT;
