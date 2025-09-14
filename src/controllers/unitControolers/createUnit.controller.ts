import type{ Request, Response } from "express";
import { unitValidationSchema } from "../../joiValidations/unitJoiValidation.ts";
import { models } from "../../models/index.ts"; 
import saveDetails from "../../services/saveDetails.ts";

export const createUnit = async (req: Request, res: Response): Promise<Response> => {
  try {
    const unitDe = req.body;

    const { error, value } = unitValidationSchema.validate(unitDe, { abortEarly: false });
    if (error) {
      return res.status(400).json({
        message: "Validation failed",
        errors: error.details.map((err) => err.message),
      });
    }

    const existingUnit = await models.Unit.findOne({ unitNumber: value.unitNumber});
    if (existingUnit) {
      return res.status(409).json({
        message: " unit number with this name already exists",
      });
    }

    const savedUnit = await saveDetails(value, "Unit");
    return res.status(201).json({
      message: "unit created successfully",
      project: savedUnit,
    });
  } catch (err: any) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: err.message,
    });
  }
};
