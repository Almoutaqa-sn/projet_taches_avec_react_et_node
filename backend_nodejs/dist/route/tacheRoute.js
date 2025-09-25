import { Router } from "express";
import { TacheController } from "../controller/TacheController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import multer from "multer";
import path from "path";
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/vocaux");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    },
});
const upload = multer({ storage });
const router = Router();
const controller = new TacheController();
router.get("/taches", authMiddleware, controller.getAll.bind(controller));
router.get("/taches/:id", authMiddleware, controller.getByUser.bind(controller));
router.post("/taches", authMiddleware, upload.single('vocal'), controller.createTache.bind(controller));
router.put("/taches/:id", authMiddleware, controller.updateTache.bind(controller));
router.delete("/taches/:id", authMiddleware, controller.deleteTache.bind(controller));
export default router;
