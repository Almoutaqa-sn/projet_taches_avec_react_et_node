var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { prisma } from "../config/db.js";
import { Statut } from "@prisma/client";
export class TacheRepository {
    findAll() {
        return __awaiter(this, void 0, void 0, function* () {
            return yield prisma.tache.findMany();
        });
    }
    findByUserId(userId_1) {
        return __awaiter(this, arguments, void 0, function* (userId, page = 1, limit = 5) {
            const skip = (page - 1) * limit;
            // userId =234;
            console.log('userId dans repo:', userId);
            const [taches, total] = yield Promise.all([
                prisma.tache.findMany({
                    where: { userId },
                    skip, // ignore les tâches des pages précédentes
                    take: limit, // limite le nombre de tâches retournées
                    orderBy: { createdAt: "desc" },
                }),
                prisma.tache.count({ where: { userId } }), // total pour la pagination
            ]);
            // console.log('NEW LOG');
            // console.log(taches);
            return { taches, total };
        });
    }
    create(data) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield prisma.tache.create({
                data: {
                    titre: data.titre,
                    description: data.description,
                    statut: data.statut || Statut.EN_ATTENTE,
                    userId: data.userId || null,
                    creatorId: typeof data.creatorId === "string" ? parseInt(data.creatorId) : data.creatorId,
                    vocal: data.vocal || null,
                },
            });
        });
    }
    update(id, data) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield prisma.tache.update({ where: { id }, data });
        });
    }
    delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            yield prisma.tache.delete({ where: { id } });
        });
    }
}
