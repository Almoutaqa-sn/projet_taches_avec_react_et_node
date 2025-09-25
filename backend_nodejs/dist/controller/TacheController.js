var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { TacheService } from "../service/TacheService.js";
import { Statut } from "@prisma/client";
export class TacheController {
    constructor() {
        this.ts = new TacheService();
    }
    getAll(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const taches = yield this.ts.getAll();
                res.json(taches);
            }
            catch (err) {
                res.status(500).json({ message: err instanceof Error ? err.message : 'An error occurred' });
            }
        });
    }
    getByUser(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const userId = parseInt(req.params.id);
                console.log('userId dans controller:', userId);
                const page = parseInt(req.query.page) || 1;
                const limit = parseInt(req.query.limit) || 5;
                const { taches, total } = yield this.ts.getByUserId(userId, page, limit);
                res.json({ taches, total, page, totalPages: Math.ceil(total / limit) });
            }
            catch (err) {
                res.status(500).json({ message: err instanceof Error ? err.message : 'An error occurred' });
            }
        });
    }
    createTache(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const userId = req.body.creatorId; // depuis token
                const { titre, description, statut, userId: assignedUserId } = req.body;
                const vocal = req.file ? `/uploads/vocaux/${req.file.filename}` : null;
                // Validate and convert statut string to Statut enum
                let validStatut;
                if (statut) {
                    if (Object.values(Statut).includes(statut)) {
                        validStatut = statut;
                    }
                    else {
                        return res.status(400).json({ message: `Invalid statut. Must be one of: ${Object.values(Statut).join(', ')}` });
                    }
                }
                const tache = yield this.ts.createTache({ titre, description, statut: validStatut, userId: assignedUserId, creatorId: userId, vocal });
                res.status(201).json(tache);
            }
            catch (err) {
                res.status(500).json({ message: err instanceof Error ? err.message : 'An error occurred' });
            }
        });
    }
    updateTache(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const id = parseInt(req.params.id);
                const userId = req.body.userId; // depuis token
                const data = Object.assign({}, req.body);
                // Validate and convert statut string to Statut enum if provided
                if (data.statut) {
                    if (Object.values(Statut).includes(data.statut)) {
                        data.statut = data.statut;
                    }
                    else {
                        return res.status(400).json({ message: `Invalid statut. Must be one of: ${Object.values(Statut).join(', ')}` });
                    }
                }
                const updated = yield this.ts.updateTache(id, userId, data);
                res.json(updated);
            }
            catch (err) {
                res.status(403).json({ message: err instanceof Error ? err.message : 'An error occurred' });
            }
        });
    }
    deleteTache(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const id = parseInt(req.params.id);
                const userId = req.body.userId; // depuis token
                yield this.ts.deleteTache(id, userId);
                res.status(204).send();
            }
            catch (err) {
                res.status(403).json({ message: err instanceof Error ? err.message : 'An error occurred' });
            }
        });
    }
}
