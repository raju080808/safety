import type{ Request, Response } from "express";
import { bookingJoiValidation } from "../../joiValidations/bookingJoiValidation.ts";
import { models } from "../../models/index.ts"; 
import saveDetails from "../../services/saveDetails.ts";

export const createBooking = async (req: Request, res: Response): Promise<void> => {
  try {
    const bookingDetails = req.body;

    const { error, value } = bookingJoiValidation.validate(bookingDetails, { abortEarly: false });
    if (error) {
       res.status(400).json({
        message: "Validation failed",
        errors: error.details.map((err) => err.message),
      });
      return;
    }

    const isexisting = await models.Booking.findOne({ projectName: value.projectName,unitNumber:value.unitNumber });
    if (isexisting) {
      res.status(409).json({
        message: `this unit${value.unitNumber} number of ${value.projectName} is alrady boked `,
      });
      return;
    }

    const conformBooking = await saveDetails(value, "Booking");

     res.status(201).json({
      message: "booking created successfully",
      project: conformBooking,
    });

    if (conformBooking) {
  const project = await models.Project.findOne({ projectName: conformBooking.projectName });
  if (project) {
    project.avalableUnits -= 1;
    await project.save(); 
  } else {
    console.log("Project not found");
  }
}
  } catch (err: any) {
     res.status(500).json({
      message: "Internal Server Error",
      error: err.message,
    });
    return;
  }
};
