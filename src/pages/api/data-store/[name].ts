import { NextApiRequest, NextApiResponse } from "next";
import container from "@/lib/container";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const dataStoreService = container.DataStoreEntityService;

  const { name } = req.query;

  if (!name || Array.isArray(name)) {
    return res.status(400).json({ error: "Invalid ID", code: 400 });
  }

  try {
    switch (req.method) {
      case "GET": {
        const data = await dataStoreService.getDataStoreEntityByName(name);
        if (!data) {
          return res.status(404).json({ error: "Data not found", code: 404 });
        }
        return res.status(200).json(data);
      }
      default:
        return res.status(405).json({ error: "Method Not Allowed", code: 405 });
    }
  } catch (err: any) {
    return res
      .status(500)
      .json({ error: "Internal Server Error", code: 500, details: err.error });
  }
}
