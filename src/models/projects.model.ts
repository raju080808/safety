import mongoose,{Schema,Document,model } from 'mongoose';
import joi from 'joi';
export interface Iproject extends Document{
    projectName:string,
    startDate:Date,
    projectType:string,
    projectStatus:string,
    totalProjectArea:string,
    city:string,
    district:string,
    address:string,
    owner:string,
    approvedBy:string,
    description:string,
    promter:string,
    landOwner:string,
    builderName:string,
    surveyNumber:string,
    totalUnits:number,
    avalableUnits:number,
    mandal:string,
    taluka:string,
    village:string
}
export const projectSchema=new Schema<Iproject>({
projectName:{ type: String, required: true, unique: true, trim: true },
 startDate: { type: Date, required: true },
  projectType: { type: String, required: true, enum: ["Apartments", "Commercial", "Form Land Plots", "Independent House","Open Plots","Villas"] },
  projectStatus: { type: String, required: true, enum: ["Just Launched", "Lauching Soon", "Sold Out", "Ready To Occupy","On Sale","Under Construction"] },
  totalProjectArea: { type: String, required: true },
  city: { type: String, required: true },
  district: { type: String, required: true },
  address: { type: String, required: true },
  owner: { type: String, required: true },
  approvedBy: { type: String, default: "" },
  description: { type: String, default: "" },
  promter: { type: String, required: true },
  landOwner: { type: String, required: true },
  builderName: { type: String, required: true },
  surveyNumber: { type: String, required: true },
  totalUnits: { type: Number, required: true, min: 1 },
  avalableUnits: { type: Number, required: true, min: 0 },
  mandal: { type: String, required: true },
  taluka: { type: String, required: true },
  village: { type: String, required: true },
}, { timestamps: true });
const Project = mongoose.model<Iproject>('Project', projectSchema, 'projects');
export default Project;

