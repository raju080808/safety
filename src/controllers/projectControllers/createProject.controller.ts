import type{ Request, Response } from "express";
import { projectJoiValidation } from "../../joiValidations/projectJoiValidation.ts";
import { models } from "../../models/index.ts"; 
import saveDetails from "../../services/saveDetails.ts";

export const createProject = async (req: Request, res: Response): Promise<Response> => {
  try {
    const projectDetails = req.body;

    const { error, value } = projectJoiValidation.validate(projectDetails, { abortEarly: false });
    if (error) {
      return res.status(400).json({
        message: "Validation failed",
        errors: error.details.map((err) => err.message),
      });
    }

    const existingProject = await models.Project.findOne({ projectName: value.projectName });
    if (existingProject) {
      return res.status(409).json({
        message: "Project with this name already exists",
      });
    }

    const savedProject = await saveDetails(value, "Project");

    return res.status(201).json({
      message: "Project created successfully",
      project: savedProject,
    });
  } catch (err: any) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: err.message,
    });
  }
};
