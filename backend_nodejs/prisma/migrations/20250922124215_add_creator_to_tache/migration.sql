/*
  Warnings:

  - Added the required column `creatorId` to the `Tache` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Tache` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `Tache` DROP FOREIGN KEY `Tache_userId_fkey`;

-- DropIndex
DROP INDEX `Tache_userId_fkey` ON `Tache`;

-- AlterTable
ALTER TABLE `Tache` ADD COLUMN `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `creatorId` INTEGER NOT NULL DEFAULT 1,
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    MODIFY `statut` ENUM('EN_COURS', 'TERMINEE', 'EN_ATTENTE') NOT NULL DEFAULT 'EN_ATTENTE',
    MODIFY `userId` INTEGER NULL;

-- AddForeignKey
ALTER TABLE `Tache` ADD CONSTRAINT `Tache_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Tache` ADD CONSTRAINT `Tache_creatorId_fkey` FOREIGN KEY (`creatorId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
