import { UserRepository } from "./user-management/repositories/user.repository";
import prisma from "./prisma/prisma";
import { AuthService } from "./auth";
import { UserService } from "./user-management/services/user.service";
import { UserProfileService } from "./user-management/services/user-profile.service";
import { UserProfileRepository } from "./user-management/repositories/user-profile.repository";

const userProfileService = new UserProfileService(
  new UserProfileRepository(prisma)
);
const userService = new UserService(
  new UserRepository(prisma),
  userProfileService
);
const authService = new AuthService(userService);

const container = {
  UserService: userService,
  AuthService: authService,
};

export default container;
