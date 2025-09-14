import type { Request, Response } from "express";
import  updateFields  from "../../services/updateFields.ts";
import { leadJoiValidation } from "../../joiValidations/leadJoiValidation.ts";

export const updateLeadDetails = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updateSchema = leadJoiValidation.fork(
      Object.keys(leadJoiValidation.describe().keys),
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

    const updatedLead = await updateFields(id, updateData, "Lead");

    if (!updatedLead) {
      res.status(404).json({ message: "lead not found" });
      return;
    }

    res.status(200).json({
      message: "lead updated successfully",
      data: updatedLead,
    });
  } catch (err: any) {
    res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
  }
};
