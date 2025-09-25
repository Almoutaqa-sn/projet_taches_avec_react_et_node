var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { UserService } from "../service/UserService.js";
export class UserController {
    constructor() {
        this.us = new UserService();
    }
    getAllUsers(req, res, next) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const users = yield this.us.getUsers();
                return res.status(200).json(users);
            }
            catch (_a) {
                return res.status(500).json({ message: "Erreur lors de la récupération des utilisateurs" });
            }
        });
    }
    getUserById(req, res, next) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const id = parseInt(req.params.id);
                const user = yield this.us.getById(id);
                if (user)
                    return res.status(200).json(user);
                return res.status(404).json({ message: "Utilisateur non trouvé" });
            }
            catch (_a) {
                return res.status(500).json({ message: "Erreur lors de la récupération de l'utilisateur" });
            }
        });
    }
    getUserWithTaches(req, res, next) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const id = parseInt(req.params.id);
                const user = yield this.us.getUserWithTaches(id);
                if (!user)
                    return res.status(404).json({ message: "Utilisateur non trouvé" });
                return res.status(200).json(user);
            }
            catch (_a) {
                return res.status(500).json({ message: "Erreur lors de la récupération de l'utilisateur avec ses tâches" });
            }
        });
    }
    createNewUser(req, res, next) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const newUser = yield this.us.createUser(req.body);
                return res.status(201).json(newUser);
            }
            catch (_a) {
                return res.status(500).json({ message: "Erreur lors de la création de l'utilisateur" });
            }
        });
    }
    updateUser(req, res, next) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const updatedUser = yield this.us.updateUser(parseInt(req.params.id), req.body);
                if (updatedUser)
                    return res.status(200).json(updatedUser);
                return res.status(404).json({ message: "Utilisateur non trouvé" });
            }
            catch (_a) {
                return res.status(500).json({ message: "Erreur lors de la mise à jour de l'utilisateur" });
            }
        });
    }
    deleteUser(req, res, next) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                yield this.us.deleteUser(parseInt(req.params.id));
                return res.status(204).send();
            }
            catch (_a) {
                return res.status(500).json({ message: "Erreur lors de la suppression de l'utilisateur" });
            }
        });
    }
    login(req, res, next) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log("Tentative de connexion reçue:", req.body); // <-- log visible à chaque requête
            try {
                const { email, password } = req.body;
                const user = yield this.us.getByEmail(email);
                console.log("User trouvé pour login:", user); // Ajout du log
                if (!user)
                    return res.status(404).json({ message: "Utilisateur non trouvé" });
                const valid = yield this.us.verifyPassword(password, user.password);
                if (!valid)
                    return res.status(401).json({ message: "Mot de passe incorrect" });
                const token = this.us.generateToken(user);
                return res.status(200).json({
                    message: "Connexion réussie",
                    token,
                    user: { id: user.id, email: user.email },
                });
            }
            catch (_a) {
                return res.status(500).json({ message: "Erreur lors de la connexion" });
            }
        });
    }
}
