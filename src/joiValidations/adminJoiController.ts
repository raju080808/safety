import Joi from "joi";

export const adminValidationSchema = Joi.object({
  name: Joi.string().trim().min(3).max(50).required(),
  organization: Joi.string().trim().min(2).max(50).required(),
  email: Joi.string().trim().email().required(),
  phoneNumber: Joi.number()
    .integer()
    .min(1000000000) 
    .max(9999999999)
    .required()
    .messages({
      "number.base": "Phone number must be a number",
      "number.min": "Phone number must be exactly 10 digits",
      "number.max": "Phone number must be exactly 10 digits",
      "any.required": "Phone number is required",
    }),
  status: Joi.string()
    .valid("Pending", "Active", "Suspended")
    .default("Pending"),
  permissions: Joi.array().items(Joi.string()).default([]),
  address: Joi.string().trim().allow("").max(100),
  password: Joi.string()
    .min(6)
    .max(50)
    .required()
    .messages({
      "string.min": "Password must be at least 6 characters long",
      "any.required": "Password is required",
    }),
});
