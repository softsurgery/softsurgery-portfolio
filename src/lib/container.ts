import { UserRepository } from "./user/repository";
import { UserService } from "./user/service";
import prisma from "./prisma/prisma";
import { AuthService } from "./auth";

const userService = new UserService(new UserRepository(prisma));
const authService = new AuthService(userService);

const container = {
  UserService: userService,
  AuthService: authService,
};

export default container;
