-- AlterTable
ALTER TABLE "orders"
  ADD COLUMN IF NOT EXISTS "delivery_address" VARCHAR,
  ADD COLUMN IF NOT EXISTS "delivery_lat" DECIMAL,
  ADD COLUMN IF NOT EXISTS "delivery_lng" DECIMAL;
