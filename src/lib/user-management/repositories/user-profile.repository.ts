import { PrismaClient } from "@prisma/client";
import { BaseRepository } from "@/lib/prisma/repositories/prisma-abstract-repository";
import { UserProfile } from "@/types";

export class UserProfileRepository extends BaseRepository<UserProfile> {
  constructor(prisma: PrismaClient) {
    super(prisma.userProfile, prisma);
  }
}
