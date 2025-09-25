import { prisma } from "../config/db.js";
import { Tache, Prisma, Statut } from "@prisma/client";

export class TacheRepository {
  async findAll(): Promise<Tache[]> {
    return await prisma.tache.findMany();
  }

  async findByUserId(userId: number, page = 1, limit = 5): Promise<{ taches: Tache[]; total: number }> {
    const skip = (page - 1) * limit;
    // userId =234;
    console.log('userId dans repo:', userId);
    
    const [taches, total] = await Promise.all([
      prisma.tache.findMany({
        where: { userId },
        skip,            // ignore les tâches des pages précédentes
        take: limit,     // limite le nombre de tâches retournées
        orderBy: { createdAt: "desc" },
      }),
      prisma.tache.count({ where: { userId } }), // total pour la pagination
    ]);
    // console.log('NEW LOG');
      
    // console.log(taches);
    return { taches, total };
  }

  async create(data: {
    titre: string;
    description?: string;
    statut?: Statut;
    userId?: number | null;
    creatorId: number | string; // accepte string ou number
    vocal?: string | null;
  }): Promise<Tache> {
    return await prisma.tache.create({
      data: {
        titre: data.titre,
        description: data.description,
        statut: data.statut || Statut.EN_ATTENTE,
        userId: data.userId || null,
        creatorId: typeof data.creatorId === "string" ? parseInt(data.creatorId) : data.creatorId,
        vocal: data.vocal || null,
      },
    });
  }

  async update(id: number, data: Partial<{ titre: string; description: string; statut: Statut; userId: number | null }>): Promise<Tache> {
    return await prisma.tache.update({ where: { id }, data });
  }

  async delete(id: number): Promise<void> {
    await prisma.tache.delete({ where: { id } });
  }
}
  

