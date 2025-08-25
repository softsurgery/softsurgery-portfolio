import { IQueryObject } from "@/lib/prisma/interfaces/query-params";
import { Paginated } from "@/lib/prisma/interfaces/pagination";
import { User } from "@/types";
import { UserRepository } from "../repositories/user.repository";
import { hashPassword } from "@/lib/hash.lib";
import { UserProfileService } from "./user-profile.service";

export class UserService {
  private userRepository: UserRepository;
  private userProfileService: UserProfileService;

  constructor(
    userRepository: UserRepository,
    userProfileService: UserProfileService
  ) {
    this.userRepository = userRepository;
    this.userProfileService = userProfileService;
  }

  async getPaginatedUsers(queryObject: IQueryObject): Promise<Paginated<User>> {
    return this.userRepository.findPaginated(queryObject);
  }

  async getAllUsers(queryObject: IQueryObject): Promise<User[]> {
    return this.userRepository.findByCondition(queryObject);
  }

  async getUserById(id: string): Promise<User | null> {
    return this.userRepository.findById(id);
  }

  async getUserByCondition(queryObject: IQueryObject) {
    return this.userRepository.findOneByCondition(queryObject);
  }

  async createUser(data: Partial<User>): Promise<User> {
    const existingUser = await this.getUserByCondition({
      filter: `email||$eq||${data.email}`,
    });
    if (existingUser) {
      throw new Error("User already exists");
    }

    const hashedPassword = data.password && (await hashPassword(data.password));
    data.password = hashedPassword;

    return this.userRepository.create(data);
  }

  async updateUser(id: string, data: Partial<User>): Promise<User> {
    if (data.password) {
      const hashedPassword = await hashPassword(data.password);
      data.password = hashedPassword;
    }
    return this.userRepository.update(id, data);
  }

  async deleteUser(id: string): Promise<User> {
    return this.userRepository.delete(id);
  }

  async countUsers(where: any = {}): Promise<number> {
    return this.userRepository.count(where);
  }

  //Extended methods
  async createUserWithProfile(data: Partial<User>): Promise<User> {
    const user = await this.createUser(data);
    await this.userProfileService.createUserProfile({
      userId: user.id,
      firstName: data.profile?.firstName,
      lastName: data.profile?.lastName,
      bio: data.profile?.bio,
    });
    return user;
  }
}
