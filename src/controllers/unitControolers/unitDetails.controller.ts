import type{ Request, Response } from "express";
import { models } from "../../models/index.ts"; 
export const findUnit=async(req:Request,res:Response):Promise<void>=>{
    const {id}=req.params;
    if(!id){
        res.status(401).json({
            message:' name is required',
        })
        return;
    }
    try{
      const unitDetails=await models.Unit.findOne(id);
      if(!unitDetails){
         res.status(401).json({
            message:`no unit found with this ${unitDetails.unitNumber} under this ${unitDetails.projectName}`,
        })
        return;
      }
      res.status(200).json({
        message:'fetched sucessfully',
        unitDetails
      })
    }
    catch(err:any){
         res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
    }
}