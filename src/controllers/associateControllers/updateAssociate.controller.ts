import type { Request, Response } from "express";
import  updateFields  from "../../services/updateFields.ts";
import { associateJoiValidation } from "../../joiValidations/associateJoiValidation.ts";

export const updateAssociateDetails = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updateSchema = associateJoiValidation.fork(
      Object.keys(associateJoiValidation.describe().keys),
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

    const updatedAssociate = await updateFields(id, updateData, "Associate");

    if (!updatedAssociate) {
      res.status(404).json({ message: "Associate not found" });
      return;
    }

    res.status(200).json({
      message: "Associate updated successfully",
      data: updatedAssociate,
    });
  } catch (err: any) {
    res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
  }
};
