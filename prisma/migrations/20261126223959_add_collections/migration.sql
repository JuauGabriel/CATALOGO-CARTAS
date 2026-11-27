/*
  Warnings:

  - A unique constraint covering the columns `[cardId,collectionId]` on the table `collection_items` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `collectionId` to the `collection_items` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "collection_items_cardId_key";

-- AlterTable
ALTER TABLE "collection_items" ADD COLUMN     "collectionId" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "collections" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "collections_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "collection_items_cardId_collectionId_key" ON "collection_items"("cardId", "collectionId");

-- AddForeignKey
ALTER TABLE "collection_items" ADD CONSTRAINT "collection_items_collectionId_fkey" FOREIGN KEY ("collectionId") REFERENCES "collections"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
