import type{ Request, Response } from "express";
import { models } from "../../models/index.ts"; 
export const getProjectNames=async(req:Request,res:Response):Promise<void>=>{
    try{
         const projectNames = await models.Project.find().select("projectName -_id");

          res.status(200).json({
            count:projectNames.length,
            projectNames,
        });
    }
    catch(err:any){
       res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
    }
}