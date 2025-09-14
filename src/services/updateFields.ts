import {models} from '../models/index.ts';
const updatefields=async(id:string,updateData:any,modelName:string)=>{
    try{
const Model=models[modelName];
 if (!Model) throw new Error(`Model '${modelName}' not found`);
 const updatedoc=await Model.findByIdAndUpdate( id,
    { $set: updateData },
    { new: true, runValidators: true })
    return updatedoc
    }
    catch(err:any){
   throw new Error(err.message || "update failed");
    }
}
export default updatefields;