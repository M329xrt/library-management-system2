-- Add nullable password hash support to existing users.
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "passwordHash" TEXT;
