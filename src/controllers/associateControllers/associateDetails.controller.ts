import type{ Request, Response } from "express";
import { models } from "../../models/index.ts"; 
export const findAssociateDetails=async(req:Request,res:Response):Promise<void>=>{
    const {id}=req.params;
    if(!id){
        res.status(401).json({
            message:'id is required',
        })
        return;
    }
    try{
      const leadDetails=await models.Associate.findById(id);
      if(!leadDetails){
         res.status(401).json({
            message:'No associate found with this id',
        })
        return;
      }
      res.status(200).json({
        message:'fetched sucessfully',
        leadDetails
      })
    }
    catch(err:any){
         res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
    }
}