// import { Router } from "express";    
// import { UserController } from "../controller/UserController.js";
// import { authMiddleware } from "../middleware/authMiddleware.js";

// const userController = new UserController();
// const route = Router();



// route.get("/users", authMiddleware, userController.getAllUsers.bind(userController));
// route.get("/users/:id", authMiddleware, userController.getUserById.bind(userController));
// route.post("/users", authMiddleware, userController.createNewUser.bind(userController));
// route.put("/users/:id", authMiddleware, userController.updateUser.bind(userController));
// route.delete("/users/:id", authMiddleware, userController.deleteUser.bind(userController));


// route.post("/login", userController.login.bind(userController));

// export default route;
import { Router } from "express";    
import { UserController } from "../controller/UserController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const userController = new UserController();
const route = Router();

// Routes utilisateurs
route.get("/users", authMiddleware, userController.getAllUsers.bind(userController));
route.get("/users/:id", authMiddleware, userController.getUserById.bind(userController));
route.get("/users/:id/taches", authMiddleware, userController.getUserWithTaches.bind(userController));

route.post("/users", userController.createNewUser.bind(userController));
route.put("/users/:id", authMiddleware, userController.updateUser.bind(userController));
route.delete("/users/:id", authMiddleware, userController.deleteUser.bind(userController));

// Auth
route.post("/login", userController.login.bind(userController));

export default route;

