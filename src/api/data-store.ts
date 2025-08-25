import axios from "./axios";

const findByName = async (name: string) => {
  const response = await axios.get(`/api/data-store/${name}`);
  return response.data;
};

export const dataStore = {
  findByName,
};
