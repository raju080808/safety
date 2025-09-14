import mongoose, { Schema, Document } from "mongoose";
import bcrypt from "bcrypt";

export interface Iadmin extends Document {
  name: string;
  organization: string;
  email: string;
  phoneNumber: string;
  status: string;
  permissions: string[];
  address: string;
  password: string;
  role:string;
}

const adminSchema = new Schema<Iadmin>(
  {
    name: { type: String, trim: true, required: true },
    organization: { type: String, trim: true, required: true, unique: true },
    email: {
      type: String,
      trim: true,
      required: true,
      unique: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please provide a valid email address",
      ],
    },
    phoneNumber: { type: String, trim: true, required: true },
    status: {
      type: String,
      enum: ["Pending", "Active", "Suspended"],
      default: "Pending",
    },
    permissions: { type: [String], default: [] }, 
    address: { type: String, trim: true },
    password: { type: String, required: true, minlength: 6 },
    role:{ type: String, required: true,trim:true}
  },
  { timestamps: true }
);

adminSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});


const Admin = mongoose.model<Iadmin>("Admin", adminSchema);

export default Admin;
