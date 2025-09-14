import type{ Request, Response } from "express";
import { models } from "../../models/index.ts"; 
export const findBookingDetails=async(req:Request,res:Response):Promise<void>=>{
    const {id}=req.params;
    if(!id){
        res.status(401).json({
            message:'id is required',
        })
        return;
    }
    try{
      const bookingDetails=await models.Booking.findById(id);
      if(!bookingDetails){
         res.status(401).json({
            message:'no Booking found with this id',
        })
        return;
      }
      res.status(200).json({
        message:'fetched sucessfully',
        bookingDetails
      })
    }
    catch(err:any){
         res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
    }
}