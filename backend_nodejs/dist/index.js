import express from "express";
import tacheRoute from "./route/tacheRoute.js";
import userRoute from "./route/userRoute.js"; // routes utilisateurs
import { authMiddleware } from "./middleware/authMiddleware.js";
const app = express();
const port = 3000;
// Middleware pour parser le JSON
app.use(express.json());
// Servir le dossier uploads en statique
app.use("/uploads", express.static("uploads"));
// Routes publiques
app.use("/api", tacheRoute);
app.use("/api", userRoute);
// Exemple de route protégée
app.get("/api/profile", authMiddleware, (req, res) => {
    // req.user est défini par authMiddleware
    res.json({
        message: "Profil de l'utilisateur connecté",
        user: req.user,
    });
});
// Lancer le serveur
app.listen(port, () => {
    console.log(`Le serveur écoute sur le port http://localhost:${port}`);
});
