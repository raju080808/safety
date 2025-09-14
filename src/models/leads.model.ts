import mongoose,{Schema,Document,model} from "mongoose";
export interface Ilead extends Document{
    firstName: string,
    lastName: string,
    primaryMobile: number,  
    secondaryMobile: number, 
    company: string,
    title: string,
    leadSource: string,
    annualRevenue: string,
    projectName: string,
    email: string,
    street: string,
    city: string,
    state: string,
    postalCode: string,      
    country: string,
    leadStatus: string,
    rating: string
}
const leadSchema = new Schema<Ilead>(
   {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },

    primaryMobile: {
     type: Number,
      required: true,
      min: 1000000000,
      max: 9999999999,
    },

    secondaryMobile: {
     type: Number,
      required: true,
      min: 1000000000,
      max: 9999999999,
    },

    company: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    leadSource: { type: String, required: true, trim: true,enum:["Web","Phone Inquiry","Partner Referral","Purchased List","other"] },
    annualRevenue: { type: String, required: true, trim: true },
    projectName: { type: String, required: true, trim: true },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      unique: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Email must be a valid email address"],
    },

    street: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },

    postalCode: {
      type: String,
      required: true,
      trim: true,
      match: [/^\d{6}$/, "Postal code must be a valid 6-digit number"], 
    },

    country: { type: String, required: true, trim: true },
    leadStatus: { type: String, required: true, trim: true,enum:["Open-Not Contacted","Working-Contacted","Closed-Converted","Closed-Not Converted","Site Visited"] },
    rating: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);
const Lead=mongoose.model<Ilead>('Lead',leadSchema,'leads');
export default Lead;
