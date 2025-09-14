import Joi from "joi";

export const bookingJoiValidation = Joi.object({
  customerName: Joi.string().required().messages({
    "string.empty": "Customer name should not be empty",
    "any.required": "Customer name is required",
  }),

  primaryMobile: Joi.number().integer().min(1000000000).max(9999999999).required().messages({
    "number.base": "Primary mobile must be a number",
    "number.min": "Primary mobile must be a valid 10-digit number",
    "number.max": "Primary mobile must be a valid 10-digit number",
    "any.required": "Primary mobile is required",
  }),

  occupation: Joi.string().required(),

  DOB: Joi.date().required().messages({
    "date.base": "DOB must be a valid date",
    "any.required": "DOB is required",
  }),

  secondaryMobile: Joi.number().integer().min(1000000000).max(9999999999).messages({
    "number.base": "Secondary mobile must be a number",
    "number.min": "Secondary mobile must be a valid 10-digit number",
    "number.max": "Secondary mobile must be a valid 10-digit number",
  }),

  customerLead: Joi.string().required(),
  projectName: Joi.string().required(),
  unitNumber: Joi.number().required(),
  rate: Joi.number().required(),
  address: Joi.string().required(),
  city: Joi.string().required(),
  state: Joi.string().required(),
  pincode: Joi.string().required(),

  nomineeName: Joi.string().required(),
  nomineeMobile: Joi.number().integer().min(1000000000).max(9999999999).required().messages({
    "number.base": "Nominee phone must be a number",
    "number.min": "Nominee phone must be a valid 10-digit number",
    "number.max": "Nominee phone must be a valid 10-digit number",
    "any.required": "Nominee phone is required",
  }),
  nomineeAddress: Joi.string().required(),

  associateName: Joi.string().required(),
  executiveName: Joi.string().required(),

  downPaymentAmount: Joi.number().required(),
  downPaymentDate: Joi.date().required(),

  numberOfInstallments: Joi.number().required(),
  emiAmount: Joi.number().required(),
  tokenAmount: Joi.number().required(),
  totalAmount: Joi.number().required(),

  firstReferenceName: Joi.string().required(),
  firstReferenceMobile: Joi.number().integer().min(1000000000).max(9999999999).required(),

  secondReferenceName: Joi.string().required(),
  secondReferenceMobile: Joi.number().integer().min(1000000000).max(9999999999).required(),
});
