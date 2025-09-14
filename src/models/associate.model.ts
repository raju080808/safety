import mongoose,{Schema,Document,model} from "mongoose";
export interface Iassociate extends Document{
    associateName:string,
    fatherName:string,
    DOB:Date;
    associateId:string,
    associateMobile:number;
    projectName:string;
    address:string;
    associateEmail:string;
    pan:string;
    adharNuber:Number;
    bankName:string,
    bankAccountNumber:string,
    bankIfscCode:string
}
const associateSchema = new Schema(
  {
    associateName: { type: String, required: true, trim: true },
    fatherName: { type: String, required: true, trim: true },
    DOB: { type: Date, required: true },

    associateMobile: {type: Number,
      required: true,
      min: 1000000000,
      max: 9999999999,
    },
     associateId:{type: String, unique: true, trim: true },
    projectName: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },

    associateEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      unique: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Email must be valid"],
    },

    pan: {
      type: String,
      required: true,
      uppercase: true,
      unique: true,
      match: [/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, "PAN must be valid (e.g. ABCDE1234F)"],
    },

    adharNuber: {
      type: Number,
      required: true,
      unique: true,
      min:100000000000,
      max:999999999999
    },

    bankName: { type: String, required: true, trim: true },

    bankAccountNumber: {
      type: String,
      required: true,
      trim: true,
      match: [/^\d{9,18}$/, "Bank account number must be 9–18 digits"],
    },

    bankIfscCode: {
      type: String,
      required: true,
      uppercase: true,
      match: [/^[A-Z]{4}0[A-Z0-9]{6}$/, "Bank IFSC must be valid"],
    },
  },
  { timestamps: true }
);
associateSchema.pre<Iassociate>("save", async function (next) {
  if (!this.isNew) return next(); 

  const lastAssociate = await Associate.findOne({}, {}, { sort: { createdAt: -1 } });

  let newIdNumber = 1;
  if (lastAssociate && lastAssociate.associateId) {

    const lastNumber = parseInt(lastAssociate.associateId.replace("ADROAS", ""), 10);
    if (!isNaN(lastNumber)) {
      newIdNumber = lastNumber + 1;
    }
  }

  this.associateId = "ADROAS" + String(newIdNumber).padStart(3, "0");
  next();
});
const Associate = model<Iassociate>("Associate", associateSchema, "associates");

export default Associate;
