import mongoose,{model,Schema,Document} from "mongoose";
export interface Ibooking extends Document{
    customerName:string,
    primaryMobile:number,
    occupation:string,
    DOB:Date,
    secondaryMobile:number,
    customerLead:string,
    projectName:string,
    unitNumber:number,
    rate:number,
    address:string,
    city:string,
    state:string,
    pincode:string,
    nomineeName:string,
    nomineeMobile:Number,
    nomineeAddress:string,
    associateName:string,
    executiveName:string,
    downPaymentAmount:number,
    downPaymentDate:Date,
    numberOfInstallments:number,
    emiAmount:number,
    tokenAmount:number,
    totalAmount:number,
    firstReferenceName:string,
    firstReferenceMobile:number,
    secondReferenceName:string,
    secondReferenceMobile:number

}
const bookingSchema= new Schema<Ibooking>(
  {
    customerName: { type: String, required: true, trim: true },
    primaryMobile: {
      type: Number,
      required: true,
      unique: true,
      min: 1000000000,
      max: 9999999999,
    },
    occupation: { type: String, required: true, trim: true },
    DOB: { type: Date, required: true },
    secondaryMobile: {
      type: Number,
      min: 1000000000,
      max: 9999999999,
    },
    customerLead: { type: String, required: true, trim: true },
    projectName: { type: String, required: true, trim: true },
    unitNumber: { type: Number, required: true },
    rate: { type: Number, required: true },
    address: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    pincode: { type: String, required: true, trim: true },
    nomineeName: { type: String, required: true, trim: true },
    nomineeMobile: {
      type: Number,
      required: true,
      min: 1000000000,
      max: 9999999999,
    },
    nomineeAddress: { type: String, required: true, trim: true },
    associateName: { type: String, required: true, trim: true },
    executiveName: { type: String, required: true, trim: true },
    downPaymentAmount: { type: Number, required: true },
    downPaymentDate: { type: Date, required: true },
    numberOfInstallments: { type: Number, required: true },
    emiAmount: { type: Number, required: true },
    tokenAmount: { type: Number, required: true },
    totalAmount: { type: Number, required: true },
    firstReferenceName: { type: String, required: true, trim: true },
    firstReferenceMobile: {
      type: Number,
      required: true,
      min: 1000000000,
      max: 9999999999,
    },
    secondReferenceName: { type: String, required: true, trim: true },
    secondReferenceMobile: {
      type: Number,
      required: true,
      min: 1000000000,
      max: 9999999999,
    },
  },
  { timestamps: true }
);


const Booking = model<Ibooking>("Booking", bookingSchema, "bookings");
export default Booking;