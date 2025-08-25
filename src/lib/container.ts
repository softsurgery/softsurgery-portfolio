import { UserRepository } from "./user-management/repositories/user.repository";
import prisma from "./prisma/prisma";
import { AuthService } from "./auth";
import { UserService } from "./user-management/services/user.service";
import { UserProfileService } from "./user-management/services/user-profile.service";
import { UserProfileRepository } from "./user-management/repositories/user-profile.repository";
import { DataStoreEntityRepository } from "./data-store/data-store.repository";
import { DataStoreEntityService } from "./data-store/data-store.service";

const userProfileService = new UserProfileService(
  new UserProfileRepository(prisma)
);
const userService = new UserService(
  new UserRepository(prisma),
  userProfileService
);
const authService = new AuthService(userService);

const dataStoreEntityService = new DataStoreEntityService(
  new DataStoreEntityRepository(prisma)
);

const container = {
  UserService: userService,
  AuthService: authService,
  DataStoreEntityService: dataStoreEntityService,
};

export default container;
