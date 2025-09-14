import type{ Request, Response } from "express";
import { leadJoiValidation } from "../../joiValidations/leadJoiValidation.ts";
import { models } from "../../models/index.ts"; 
import saveDetails from "../../services/saveDetails.ts";

export const createLead = async (req: Request, res: Response): Promise<Response> => {
  try {
    const leadDetails = req.body;

    const { error, value } = leadJoiValidation.validate(leadDetails, { abortEarly: false });
    if (error) {
      return res.status(400).json({
        message: "Validation failed",
        errors: error.details.map((err) => err.message),
      });
    }

    const existingLead= await models.Lead.findOne({ leadEmail: value.leadEmail});
    if (existingLead) {
      return res.status(409).json({
        message: "Lead with this email already exists",
      });
    }

    const savedLead = await saveDetails(value, "Lead");

    return res.status(201).json({
      message: "lead created successfully",
      project: savedLead,
    });
  } catch (err: any) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: err.message,
    });
  }
};
