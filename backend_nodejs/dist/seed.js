var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { PrismaClient, Statut } from "@prisma/client";
import bcrypt from "bcrypt";
const prisma = new PrismaClient();
function main() {
    return __awaiter(this, void 0, void 0, function* () {
        console.log("Seeding database...");
        // Nettoyage des anciennes données
        yield prisma.tache.deleteMany();
        yield prisma.user.deleteMany();
        // Création des utilisateurs
        const users = [
            { name: "Alice", email: "alice@example.com", password: "password123" },
            { name: "Bob", email: "bob@example.com", password: "password123" },
            { name: "Charlie", email: "charlie@example.com", password: "password123" },
        ];
        const createdUsers = [];
        for (const u of users) {
            const hashedPassword = yield bcrypt.hash(u.password, 10);
            const user = yield prisma.user.create({
                data: {
                    name: u.name,
                    email: u.email,
                    password: hashedPassword,
                },
            });
            createdUsers.push(user);
        }
        console.log("Utilisateurs créés :", createdUsers);
        // Création des tâches
        const taches = [
            {
                titre: "Faire les courses",
                description: "Acheter du lait, du pain et des œufs",
                statut: Statut.EN_ATTENTE,
                creatorId: createdUsers[0].id,
                userId: createdUsers[1].id,
            },
            {
                titre: "Réviser Prisma",
                description: "Lire la documentation et faire des exercices",
                statut: Statut.EN_COURS,
                creatorId: createdUsers[1].id,
                userId: createdUsers[2].id,
            },
            {
                titre: "Préparer réunion",
                description: "Créer l'ordre du jour et les slides",
                statut: Statut.TERMINEE,
                creatorId: createdUsers[2].id,
                userId: createdUsers[0].id,
            },
            {
                titre: "Enregistrer vocal test",
                description: "Tester la fonctionnalité vocale",
                statut: Statut.EN_ATTENTE,
                creatorId: createdUsers[0].id,
                userId: null, // Tâche non assignée
                vocal: "test.mp3",
            },
        ];
        for (const t of taches) {
            yield prisma.tache.create({ data: t });
        }
        console.log("Seeding finished.");
    });
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(() => __awaiter(void 0, void 0, void 0, function* () {
    yield prisma.$disconnect();
}));
