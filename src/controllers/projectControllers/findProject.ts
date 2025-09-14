import type{ Request, Response } from "express";
import { models } from "../../models/index.ts"; 
export const findProject=async(req:Request,res:Response):Promise<void>=>{
    const {projectName}=req.params;
    if(!projectName){
        res.status(401).json({
            message:'project name is required',
        })
        return;
    }
    try{
      const projectDetails=await models.Project.findOne({projectName});
      if(!projectDetails){
         res.status(401).json({
            message:'no project found with this name',
        })
        return;
      }
      res.status(200).json({
        message:'fetched sucessfully',
        projectDetails
      })
    }
    catch(err:any){
         res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
    }
}