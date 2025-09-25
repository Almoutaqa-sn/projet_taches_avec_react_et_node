import { PrismaClient, Statut } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Nettoyage des anciennes données
  await prisma.tache.deleteMany();
  await prisma.user.deleteMany();

  // Création des utilisateurs
  const users = [
    { name: "Alice", email: "alice@example.com", password: "password123" },
    { name: "Bob", email: "bob@example.com", password: "password123" },
    { name: "Charlie", email: "charlie@example.com", password: "password123" },
  ];

  const createdUsers = [];
  for (const u of users) {
    const hashedPassword = await bcrypt.hash(u.password, 10);
    const user = await prisma.user.create({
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
  const taches: Parameters<typeof prisma.tache.create>[0]["data"][] = [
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
    await prisma.tache.create({ data: t });
  }

  console.log("Seeding finished.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
