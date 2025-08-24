import { Paginated } from "@/lib/prisma/interfaces/pagination";
import { IQueryObject } from "@/lib/prisma/interfaces/query-params";
import { User } from "@/types";
import axios from "./axios";

const findPaginated = async ({
  page = "1",
  size = "5",
  sort,
  filter = "",
  search = "",
}: IQueryObject): Promise<Paginated<User>> => {
  const params: { [key: string]: any } = {
    page,
    size,
    sort,
  };

  if (search) params.search = search;
  if (filter) params.filter = filter;

  const response = await axios.get<Paginated<User>>(`/api/users/list`, {
    params,
  });

  return response.data;
};

const findAll = async (): Promise<User[]> => {
  const response = await axios.get<User[]>(`/api/users`);
  return response.data;
};

const findById = async (id: string): Promise<User> => {
  const response = await axios.get<User>(`/api/users/${id}`);
  return response.data;
};

const create = async (user: Partial<User>): Promise<User> => {
  const response = await axios.post("/api/users", user);
  return response.data;
};

const update = async (id?: string, user?: Partial<User>): Promise<User> => {
  const response = await axios.put(`/api/users/${id}`, user);
  return response.data;
};

const remove = async (id?: string): Promise<User> => {
  const response = await axios.delete(`/api/users/${id}`);
  return response.data;
};

export const user = {
  findPaginated,
  findAll,
  findById,
  create,
  update,
  remove,
};
