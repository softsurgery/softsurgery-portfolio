import axios from "axios";

const access = async (payload: { email: string; password: string }) => {
  const response = await axios.post("/api/auth", payload);
  return response.data;
};

export const auth = {
  access,
};
