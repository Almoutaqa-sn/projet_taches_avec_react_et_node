// // 
// import { UserRepository } from "../repository/UserRepository.js";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";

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
  private ur: UserRepository;

  constructor() {
    this.ur = new UserRepository();
  }

  async getUsers() {
    return this.ur.findAll();
  }

  async getById(id: number) {
    return this.ur.findById(id);
  }

  async getUserWithTaches(id: number) {
    return this.ur.findById(id); // inclut déjà les tâches
  }

  async getByEmail(email: string) {
    return this.ur.findByEmail(email);
  }

  async createUser(data: any) {
    if (data.password) {
      data.password = await bcrypt.hash(data.password, 10);
    }
    return this.ur.create(data);
  }

  async updateUser(id: number, data: any) {
    if (data.password) {
      data.password = await bcrypt.hash(data.password, 10);
    }
    return this.ur.update(id, data);
  }

  async deleteUser(id: number) {
    return this.ur.delete(id);
  }

  async verifyPassword(password: string, hashedPassword: string) {
    return bcrypt.compare(password, hashedPassword);
  }

  generateToken(user: any) {
    return jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET || "secretkey",
      { expiresIn: "1h" }
    );
  }
}
