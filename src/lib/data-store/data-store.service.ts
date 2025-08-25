import { IQueryObject } from "@/lib/prisma/interfaces/query-params";
import { Paginated } from "@/lib/prisma/interfaces/pagination";
import { DataStoreEntity } from "@/types";
import { DataStoreEntityRepository } from "./data-store.repository";

export class DataStoreEntityService {
  private dataStoreEntityRepository: DataStoreEntityRepository;

  constructor(dataStoreEntityRepository: DataStoreEntityRepository) {
    this.dataStoreEntityRepository = dataStoreEntityRepository;
  }

  async getPaginatedDataStoreEntitys(
    queryObject: IQueryObject
  ): Promise<Paginated<DataStoreEntity>> {
    return this.dataStoreEntityRepository.findPaginated(queryObject);
  }

  async getAllDataStoreEntitys(
    queryObject: IQueryObject
  ): Promise<DataStoreEntity[]> {
    return this.dataStoreEntityRepository.findByCondition(queryObject);
  }

  async getDataStoreEntityById(id: string): Promise<DataStoreEntity | null> {
    return this.dataStoreEntityRepository.findById(id);
  }

  async getDataStoreEntityByName(
    name: string
  ): Promise<DataStoreEntity | null> {
    return this.dataStoreEntityRepository.findOneByCondition({
      filter: `name||$eq||${name}`,
    });
  }

  async getDataStoreEntityByCondition(queryObject: IQueryObject) {
    return this.dataStoreEntityRepository.findOneByCondition(queryObject);
  }

  async createDataStoreEntity(
    data: Partial<DataStoreEntity>
  ): Promise<DataStoreEntity> {
    return this.dataStoreEntityRepository.create(data);
  }

  async updateDataStoreEntity(
    id: string,
    data: Partial<DataStoreEntity>
  ): Promise<DataStoreEntity> {
    return this.dataStoreEntityRepository.update(id, data);
  }

  async deleteDataStoreEntity(id: string): Promise<DataStoreEntity> {
    return this.dataStoreEntityRepository.delete(id);
  }

  async countDataStoreEntitys(where: any = {}): Promise<number> {
    return this.dataStoreEntityRepository.count(where);
  }
}
