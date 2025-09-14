import mongoose ,{Schema,model,Document} from 'mongoose';
export interface Icustomer extends Document{
    customerName:string,
    mobile:number,
    projectName:string,
    unitNumber:number,
    customerEmail:string
}
export const customerSchema=new Schema({
    customerName:{type:String,required:true,trim:true},
    mobile:{type: Number,
      required: true,
      min: 1000000000,
      max: 9999999999,},
    projectName:{type:String,trim:true,required:true},
    unitNumber:{type:Number,required:true,trim:true},
    customerEmail:{type: String,required: true,lowercase: true,trim: true,unique: true,
                  match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Customer email must be valid"]},
})
const Customer=mongoose.model('Customer',customerSchema,'customers');
export default Customer;