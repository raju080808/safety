import mongoose,{Schema,model,Document} from "mongoose";
import Project from "./projects.model.ts";
export interface Iunit extends Document{
    projectName:string;
    unitNumber:number;
    unitType:string;
    facing:string;
    totalSquareFeet:string;
    totalYards:string;
    unitSize:string;
    belongsTo:string;
    unitStatus:string;
    soldBy:string;
    customerMobile:number;
    baseUnitPrice:number;
    sellingPrice:number;
    associateName:string;
    associateMobile:number;
    associateCommission:number;
    commissionPercentage:string;

}


const UnitSchema = new Schema<Iunit>(
  {
    projectName: { type: String, required: true, index: true },
    unitNumber: { type: Number, required: true },
    unitType: { type: String, required: true },
    facing: { type: String,required:true },
    totalSquareFeet: { type: String },
    totalYards: { type: String },
    unitSize:  { 
      type: String,
      required: true,
      trim: true,
      match: [/^\d{1,4}[xX]\d{1,4}$/, "Unit size must be in 'LxB' format (e.g. 23X54)"]
    },
    belongsTo: { type: String ,required:true},
    unitStatus: { type: String, required:true,enum: ["Available", "Sold", "Booked","Transferred"], default: "Available" },
    soldBy: { type: String,enum:["Associate","direct","Employee","Reference"] },
    customerMobile: { type: Number },
    baseUnitPrice: { type: Number ,required:true},
    sellingPrice: { type: Number ,required:true},
    associateName: { type: String ,required:true},
    associateMobile:{type:Number,required:true,min:1000000000,max:9999999999},
    associateCommission: { type: Number },
    commissionPercentage: { type: String },
  },
  {
    timestamps: true, 
  }
);

UnitSchema.index({ projectName: 1, unitNumber: 1 }, { unique: true });
UnitSchema.pre<Iunit>("validate", async function (next) {
  try {
    const project = await Project.findOne({ projectName: this.projectName });
    if (!project) {
      return next(new Error("Project not found for this unit."));
    }

    const maxUnits = project.totalUnits; 
    if (this.unitNumber > maxUnits) {
      return next(
        new Error(
          `Unit number ${this.unitNumber} exceeds the max allowed units (${maxUnits}) for project ${this.projectName}`
        )
      );
    }

    next();
  } catch (err) {
    next(err as Error);
  }
});
const Unit =mongoose.model<Iunit>("Unit",UnitSchema,"units")
export default Unit;