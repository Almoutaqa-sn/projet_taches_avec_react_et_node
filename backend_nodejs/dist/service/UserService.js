// // 
// import { UserRepository } from "../repository/UserRepository.js";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
// export class UserService {
//   private ur: UserRepository;
//   constructor() {
//     this.ur = new UserRepository();
//   }
//   async getUsers() {
//     return await this.ur.findAll();
//   }
//   async getById(id: number) {
//     return await this.ur.findById(id);
//   }
//   async getByEmail(email: string) {
//     return await this.ur.findByEmail(email);
//   }
//   async createUser(data: any) {
//     if (data.password) {
//       const hashedPassword = await bcrypt.hash(data.password, 10);
//       data.password = hashedPassword;
//     }
//     return await this.ur.create(data);
//   }
//   async updateUser(id: number, data: any) {
//     if (data.password) {
//       const hashedPassword = await bcrypt.hash(data.password, 10);
//       data.password = hashedPassword;
//     }
//     return await this.ur.update(id, data);
//   }
//   async deleteUser(id: number) {
//     return await this.ur.delete(id);
//   }
//   async verifyPassword(password: string, hashedPassword: string) {
//     return await bcrypt.compare(password, hashedPassword);
//   }
//   generateToken(user: any) {
//     return jwt.sign(
//       { id: user.id, email: user.email },
//       process.env.JWT_SECRET || "secretkey",
//       { expiresIn: "1h" }
//     );
//   }
// }
import { UserRepository } from "../repository/UserRepository.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
export class UserService {
    constructor() {
        this.ur = new UserRepository();
    }
    getUsers() {
        return __awaiter(this, void 0, void 0, function* () {
            return this.ur.findAll();
        });
    }
    getById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.ur.findById(id);
        });
    }
    getUserWithTaches(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.ur.findById(id); // inclut déjà les tâches
        });
    }
    getByEmail(email) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.ur.findByEmail(email);
        });
    }
    createUser(data) {
        return __awaiter(this, void 0, void 0, function* () {
            if (data.password) {
                data.password = yield bcrypt.hash(data.password, 10);
            }
            return this.ur.create(data);
        });
    }
    updateUser(id, data) {
        return __awaiter(this, void 0, void 0, function* () {
            if (data.password) {
                data.password = yield bcrypt.hash(data.password, 10);
            }
            return this.ur.update(id, data);
        });
    }
    deleteUser(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.ur.delete(id);
        });
    }
    verifyPassword(password, hashedPassword) {
        return __awaiter(this, void 0, void 0, function* () {
            return bcrypt.compare(password, hashedPassword);
        });
    }
    generateToken(user) {
        return jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET || "secretkey", { expiresIn: "1h" });
    }
}
