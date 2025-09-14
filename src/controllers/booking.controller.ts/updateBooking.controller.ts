import type { Request, Response } from "express";
import  updateFields  from "../../services/updateFields.ts";
import { bookingJoiValidation } from "../../joiValidations/bookingJoiValidation.ts";

export const updateBookingDetails = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updateSchema = bookingJoiValidation.fork(
      Object.keys(bookingJoiValidation.describe().keys),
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

    const updatedBooking = await updateFields(id, updateData, "Booking");

    if (!updatedBooking) {
      res.status(404).json({ message: "booking not found" });
      return;
    }

    res.status(200).json({
      message: "Booking updated successfully",
      data: updatedBooking,
    });
  } catch (err: any) {
    res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
  }
};
