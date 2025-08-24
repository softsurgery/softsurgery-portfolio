import { NextApiRequest, NextApiResponse } from "next";
import container from "@/lib/container";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const authService = container.AuthService;
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed", code: 405 });
  }
  try {
    const response = await authService.signin(req.body);
    return res.status(200).json(response);
  } catch (err: any) {
    return res.status(500).json({ error: err.message, code: 500 });
  }
}
