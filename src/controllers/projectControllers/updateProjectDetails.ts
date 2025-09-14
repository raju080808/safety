import type { Request, Response } from "express";
import  updateFields  from "../../services/updateFields.ts";
import { projectJoiValidation } from "../../joiValidations/projectJoiValidation.ts";

export const updateProjectDetails = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updateSchema = projectJoiValidation.fork(
      Object.keys(projectJoiValidation.describe().keys),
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

    const updatedProject = await updateFields(id, updateData, "Project");

    if (!updatedProject) {
      res.status(404).json({ message: "Project not found" });
      return;
    }

    res.status(200).json({
      message: "Project updated successfully",
      data: updatedProject,
    });
  } catch (err: any) {
    res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
  }
};
