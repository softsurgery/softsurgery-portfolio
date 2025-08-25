import { PrismaClient } from "@prisma/client";
import { BaseRepository } from "@/lib/prisma/repositories/prisma-abstract-repository";
import { DataStoreEntity } from "@/types";

export class DataStoreEntityRepository extends BaseRepository<DataStoreEntity> {
  constructor(prisma: PrismaClient) {
    super(prisma.dataStoreEntity, prisma);
  }
}
