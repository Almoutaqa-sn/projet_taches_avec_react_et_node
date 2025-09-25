import { TacheRepository } from "../repository/TacheRepository.js";
import { Statut } from "@prisma/client";

export class TacheService {
  private tr: TacheRepository;

  constructor() {
    this.tr = new TacheRepository();
  }

  getAll() {
    return this.tr.findAll();
  }

  getById(id: number) {
    return this.tr.findById(id);
  }

  getByUserId(userId: number, page = 1, limit = 5) {
    return this.tr.findByUserId(userId, page, limit);
  }

  createTache(data: {
    titre: string;
    description?: string;
    statut?: Statut;
    userId?: number | null;
    creatorId: number;
    vocal?: string | null;
  }) {
    return this.tr.create(data);
  }

  updateTache(id: number, userId: number, data: Partial<{ titre: string; description: string; statut: Statut; userId: number | null }>) {
    // Vérification que l'utilisateur est autorisé à modifier
    return this.tr.findById(id).then((tache) => {
      if (!tache) throw new Error("Tâche non trouvée");
      if (tache.creatorId !== userId && tache.userId !== userId) throw new Error("Non autorisé");
      return this.tr.update(id, data);
    });
  }

  deleteTache(id: number, userId: number) {
    return this.tr.findById(id).then((tache) => {
      if (!tache) throw new Error("Tâche non trouvée");
      if (tache.creatorId !== userId && tache.userId !== userId) throw new Error("Non autorisé");
      return this.tr.delete(id);
    });
  }
}
