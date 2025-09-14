import type { Request, Response } from "express";
import  updateFields  from "../../services/updateFields.ts";
import { unitValidationSchema } from "../../joiValidations/unitJoiValidation.ts";

export const updateUnitDetails = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updateSchema = unitValidationSchema.fork(
      Object.keys(unitValidationSchema.describe().keys),
      (schema) => schema.optional()
    );

    const { error } = updateSchema.validate(updateData, { abortEarly: false });
    if (error) {
      res.status(400).json({
        message: "Validation failed",
        details: error.details.map((d) => d.message),
      });
      return;
    }

    const updatedUnit = await updateFields(id, updateData, "Unit");

    if (!updatedUnit) {
      res.status(404).json({ message: "Unit not found" });
      return;
    }

    res.status(200).json({
      message: "unit updated successfully",
      data: updatedUnit,
    });
  } catch (err: any) {
    res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
  }
};
