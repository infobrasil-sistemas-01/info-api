-- CreateEnum
CREATE TYPE "IntegrationRequestType" AS ENUM ('NEW_ACCESS', 'SCOPE_EXPANSION');

-- AlterTable
ALTER TABLE "integration_requests"
ADD COLUMN "request_type" "IntegrationRequestType" NOT NULL DEFAULT 'NEW_ACCESS',
ADD COLUMN "requester_user_id" TEXT,
ADD COLUMN "requester_username" TEXT;

-- AddForeignKey
ALTER TABLE "integration_requests"
ADD CONSTRAINT "integration_requests_requester_user_id_fkey"
FOREIGN KEY ("requester_user_id") REFERENCES "users"("id")
ON DELETE SET NULL ON UPDATE CASCADE;
