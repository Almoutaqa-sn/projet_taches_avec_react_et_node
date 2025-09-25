import { Request, Response, NextFunction } from "express";
import { UserService } from "../service/UserService.js";

export class UserController {
  private us: UserService;

  constructor() {
    this.us = new UserService();
  }

  async getAllUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const users = await this.us.getUsers();
      return res.status(200).json(users);
    } catch {
      return res.status(500).json({ message: "Erreur lors de la récupération des utilisateurs" });
    }
  }

  async getUserById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id);
      const user = await this.us.getById(id);
      if (user) return res.status(200).json(user);
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    } catch {
      return res.status(500).json({ message: "Erreur lors de la récupération de l'utilisateur" });
    }
  }

  async getUserWithTaches(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id);
      const user = await this.us.getUserWithTaches(id);
      if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });
      return res.status(200).json(user);
    } catch {
      return res.status(500).json({ message: "Erreur lors de la récupération de l'utilisateur avec ses tâches" });
    }
  }

  async createNewUser(req: Request, res: Response, next: NextFunction) {
    try {
      const newUser = await this.us.createUser(req.body);
      return res.status(201).json(newUser);
    } catch {
      return res.status(500).json({ message: "Erreur lors de la création de l'utilisateur" });
    }
  }

  async updateUser(req: Request, res: Response, next: NextFunction) {
    try {
      const updatedUser = await this.us.updateUser(parseInt(req.params.id), req.body);
      if (updatedUser) return res.status(200).json(updatedUser);
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    } catch {
      return res.status(500).json({ message: "Erreur lors de la mise à jour de l'utilisateur" });
    }
  }

  async deleteUser(req: Request, res: Response, next: NextFunction) {
    try {
      await this.us.deleteUser(parseInt(req.params.id));
      return res.status(204).send();
    } catch {
      return res.status(500).json({ message: "Erreur lors de la suppression de l'utilisateur" });
    }
  }

  async login(req: Request, res: Response, next: NextFunction) {
    console.log("Tentative de connexion reçue:", req.body); // <-- log visible à chaque requête
    try {
      const { email, password } = req.body;
      const user = await this.us.getByEmail(email);
      console.log("User trouvé pour login:", user); // Ajout du log
      if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });

      const valid = await this.us.verifyPassword(password, user.password);
      if (!valid) return res.status(401).json({ message: "Mot de passe incorrect" });

      const token = this.us.generateToken(user);
      return res.status(200).json({
        message: "Connexion réussie",
        token,
        user: { id: user.id, email: user.email },
      });
    } catch {
      return res.status(500).json({ message: "Erreur lors de la connexion" });
    }
  }
}


