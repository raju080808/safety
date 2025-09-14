import type{ Request, Response } from "express";
import { adminValidationSchema } from "../../joiValidations/adminJoiController.ts";
import { models } from "../../models/index.ts"; 
import saveDetails from "../../services/saveDetails.ts";

export const createAdmin = async (req: Request, res: Response): Promise<Response> => {
  try {
    const adminDetails = req.body;

    const { error, value } = adminValidationSchema.validate(adminDetails, { abortEarly: false });
    if (error) {
      return res.status(400).json({
        message: "Validation failed",
        errors: error.details.map((err) => err.message),
      });
    }

    const existingAdmin= await models.Lead.findOne({ email: value.email});
    if (existingAdmin) {
      return res.status(409).json({
        message: "Admin with this email already exists",
      });
    }

    const savedAdmin = await saveDetails(value, "Lead");

    return res.status(201).json({
      message: "lead created successfully",
      project: savedAdmin,
    });
  } catch (err: any) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: err.message,
    });
  }
};
