/*
  Warnings:

  - You are about to drop the column `role` on the `Organization` table. All the data in the column will be lost.
  - You are about to drop the column `role` on the `User` table. All the data in the column will be lost.
  - Added the required column `accessLevel` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `designation` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "AccessLevel" AS ENUM ('L1', 'L2', 'L3');

-- AlterTable
ALTER TABLE "Organization" DROP COLUMN "role",
ADD COLUMN     "accessLevel" "AccessLevel" NOT NULL DEFAULT 'L1';

-- AlterTable
ALTER TABLE "User" DROP COLUMN "role",
ADD COLUMN     "accessLevel" "AccessLevel" NOT NULL,
ADD COLUMN     "designation" TEXT NOT NULL;

-- DropEnum
DROP TYPE "Role";
