import { TacheRepository } from "../repository/TacheRepository.js";
export class TacheService {
    constructor() {
        this.tr = new TacheRepository();
    }
    getAll() {
        return this.tr.findAll();
    }
    getById(id) {
        return this.tr.findById(id);
    }
    getByUserId(userId, page = 1, limit = 5) {
        return this.tr.findByUserId(userId, page, limit);
    }
    createTache(data) {
        return this.tr.create(data);
    }
    updateTache(id, userId, data) {
        // Vérification que l'utilisateur est autorisé à modifier
        return this.tr.findById(id).then((tache) => {
            if (!tache)
                throw new Error("Tâche non trouvée");
            if (tache.creatorId !== userId && tache.userId !== userId)
                throw new Error("Non autorisé");
            return this.tr.update(id, data);
        });
    }
    deleteTache(id, userId) {
        return this.tr.findById(id).then((tache) => {
            if (!tache)
                throw new Error("Tâche non trouvée");
            if (tache.creatorId !== userId && tache.userId !== userId)
                throw new Error("Non autorisé");
            return this.tr.delete(id);
        });
    }
}
