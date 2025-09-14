import type{ Request, Response } from "express";
import  {associateJoiValidation} from '../../joiValidations/associateJoiValidation.ts'
import { models } from "../../models/index.ts"; 
import saveDetails from "../../services/saveDetails.ts";

export const createAssociate = async (req: Request, res: Response): Promise<Response> => {
  try {
    const associateDetails = req.body;

    const { error, value } = associateJoiValidation.validate(associateDetails, { abortEarly: false });
    if (error) {
      return res.status(400).json({
        message: "Validation failed",
        errors: error.details.map((err) => err.message),
      });
    }

    const isexisting= await models.Lead.findOne({ associateEmail: value.associateEmail});
    if (isexisting) {
      return res.status(409).json({
        message: "associate with this email already exists",
      });
    }

    const savedAssociate = await saveDetails(value, "Associate");

    return res.status(201).json({
      message: "Associate created successfully",
      project: savedAssociate,
    });
  } catch (err: any) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: err.message,
    });
  }
};
