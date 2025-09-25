import { Request, Response } from "express";
import { TacheService } from "../service/TacheService.js";
import { Statut } from "@prisma/client";
import multer from "multer";

export class TacheController {
  private ts: TacheService;
    getTaches: any;
    getTacheById: any;

  constructor() {
    this.ts = new TacheService();
  }

  async getAll(req: Request, res: Response) {
    try {
      const taches = await this.ts.getAll();
      res.json(taches);
    } catch (err) {
      res.status(500).json({ message: err instanceof Error ? err.message : 'An error occurred' });
    }
  }

  async getByUser(req: Request, res: Response) {
    try {
      const userId = parseInt(req.params.id);
      console.log('userId dans controller:', userId);
      
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 5;
      const { taches, total } = await this.ts.getByUserId(userId, page, limit);
   
      
      res.json({ taches, total, page, totalPages: Math.ceil(total / limit) });
    } catch (err) {
      res.status(500).json({ message: err instanceof Error ? err.message : 'An error occurred' });
    }
  }

  async createTache(req: Request, res: Response) {
    try {
      const userId = req.body.creatorId; // depuis token
      const { titre, description, statut, userId: assignedUserId } = req.body;

      const vocal=req.file ?`/uploads/vocaux/${req.file.filename}` : null;
      
      // Validate and convert statut string to Statut enum
      let validStatut: Statut | undefined;
      if (statut) {
        if (Object.values(Statut).includes(statut as Statut)) {
          validStatut = statut as Statut;
        } else {
          return res.status(400).json({ message: `Invalid statut. Must be one of: ${Object.values(Statut).join(', ')}` });
        }
      }
      
      const tache = await this.ts.createTache({ titre, description, statut: validStatut, userId: assignedUserId, creatorId: userId,vocal });
      res.status(201).json(tache);
    } catch (err) {
      res.status(500).json({ message: err instanceof Error ? err.message : 'An error occurred' });
    }
  }

  async updateTache(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id);
      const userId = req.body.userId; // depuis token
      const data = { ...req.body };
      
      // Validate and convert statut string to Statut enum if provided
      if (data.statut) {
        if (Object.values(Statut).includes(data.statut as Statut)) {
          data.statut = data.statut as Statut;
        } else {
          return res.status(400).json({ message: `Invalid statut. Must be one of: ${Object.values(Statut).join(', ')}` });
        }
      }
      
      const updated = await this.ts.updateTache(id, userId, data);
      res.json(updated);
    } catch (err) {
      res.status(403).json({ message: err instanceof Error ? err.message : 'An error occurred' });
    }
  }

  async deleteTache(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id);
      const userId = req.body.userId; // depuis token
      await this.ts.deleteTache(id, userId);
      res.status(204).send();
    } catch (err) {
      res.status(403).json({ message: err instanceof Error ? err.message : 'An error occurred' });
    }
  }
}
