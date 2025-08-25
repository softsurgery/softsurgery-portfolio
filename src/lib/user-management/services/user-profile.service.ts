import { IQueryObject } from "@/lib/prisma/interfaces/query-params";
import { Paginated } from "@/lib/prisma/interfaces/pagination";
import { User, UserProfile } from "@/types";
import { hashPassword } from "@/lib/hash.lib";
import { UserProfileRepository } from "../repositories/user-profile.repository";

export class UserProfileService {
  private userPrfileRepository: UserProfileRepository;

  constructor(userPrfileRepository: UserProfileRepository) {
    this.userPrfileRepository = userPrfileRepository;
  }

  async getPaginatedUserProfiles(
    queryObject: IQueryObject
  ): Promise<Paginated<UserProfile>> {
    return this.userPrfileRepository.findPaginated(queryObject);
  }

  async getAllUserProfiles(queryObject: IQueryObject): Promise<UserProfile[]> {
    return this.userPrfileRepository.findByCondition(queryObject);
  }

  async getUserProfileById(id: string): Promise<UserProfile | null> {
    return this.userPrfileRepository.findById(id);
  }

  async getUserProfileByCondition(queryObject: IQueryObject) {
    return this.userPrfileRepository.findOneByCondition(queryObject);
  }

  async createUserProfile(data: Partial<UserProfile>): Promise<UserProfile> {
    return this.userPrfileRepository.create(data);
  }

  async updateUserProfile(
    id: string,
    data: Partial<UserProfile>
  ): Promise<UserProfile> {
    return this.userPrfileRepository.update(id, data);
  }

  async deleteUserProfile(id: string): Promise<UserProfile> {
    return this.userPrfileRepository.delete(id);
  }

  async countUserProfiles(where: any = {}): Promise<number> {
    return this.userPrfileRepository.count(where);
  }
}
