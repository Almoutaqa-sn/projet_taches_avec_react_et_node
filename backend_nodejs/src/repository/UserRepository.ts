// import { User } from "@prisma/client";
// import { IRepository } from "./IRepository.js";
// import { prisma } from "../config/db.js";

// export class UserRepository implements IRepository<User> {

//   async findAll(): Promise<User[]> {
//     return await prisma.user.findMany();
//   }

//   async findById(id: number): Promise<User | null> {
//     return await prisma.user.findUnique({
//       where: { id },
//     });
//   }

//   async findByEmail(email: string): Promise<User | null> {
//     return await prisma.user.findUnique({
//       where: { email },
//     });
//   }

//   async create(data: Omit<User, "id">): Promise<User> {
//     return await prisma.user.create({ data });
//   }

//   async update(id: number, data: Partial<User>): Promise<User | null> {
//     return await prisma.user.update({
//       where: { id },
//       data,
//     });
//   }

//   async delete(id: number): Promise<void> {
//     await prisma.user.delete({
//       where: { id },
//     });
//   }
// }
import { User } from "@prisma/client";
import { IRepository } from "./IRepository.js";
import { prisma } from "../config/db.js";

export class UserRepository implements IRepository<User> {

  async findAll(): Promise<User[]> {
    return await prisma.user.findMany({
      include: {
        createdTasks: true,  // tâches créées par l'utilisateur
        taches: true,        // tâches assignées à l'utilisateur
      },
    });
  }

  async findById(id: number): Promise<User | null> {
    return await prisma.user.findUnique({
      where: { id },
      include: {
        createdTasks: true,
        taches: true,
      },
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    return await prisma.user.findUnique({
      where: { email },
      // select: { id: true, email: true, password: true, name: true }, // décommente si besoin
    });
  }

  async create(data: Omit<User, "id">): Promise<User> {
    return await prisma.user.create({ data });
  }

  async update(id: number, data: Partial<User>): Promise<User | null> {
    return await prisma.user.update({ where: { id }, data });
  }

  async delete(id: number): Promise<void> {
    await prisma.user.delete({ where: { id } });
  }
}

