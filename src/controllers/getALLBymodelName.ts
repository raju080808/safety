import type { Request, Response } from "express";
import { models } from "../models/index.ts";

function toModelName(type: string): string {
  let singular = type.endsWith("s") ? type.slice(0, -1) : type;
  return singular.charAt(0).toUpperCase() + singular.slice(1).toLowerCase();
}

export const getAllByType = async (req: Request, res: Response): Promise<void> => {
  const { type } = req.params;

  const modelName = toModelName(type);
  const Model = models[modelName];

  if (!Model) {
    res.status(400).json({ message: `Model '${modelName}' not found for type '${type}'` });
    return;
  }

  try {
    const docs = await Model.find({});
    res.status(200).json({
      message: `${modelName} records fetched successfully`,
      count: docs.length,
      data: docs,
    });
  } catch (err: any) {
    res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
  }
};
