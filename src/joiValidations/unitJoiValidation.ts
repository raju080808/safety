import Joi from "joi";

export const unitValidationSchema = Joi.object({
  projectName: Joi.string().required().messages({
    "any.required": "Project name is required",
    "string.base": "Project name must be a string",
  }),
  unitNumber: Joi.number().integer().required().messages({
    "any.required": "Unit number is required",
    "number.base": "Unit number must be a number",
    "number.integer": "Unit number must be an integer",
  }),
  unitType: Joi.string().required().messages({
    "any.required": "Unit type is required",
  }),
  facing: Joi.string().required().messages({
    "any.required": "Facing is required",
  }),
  totalSquareFeet: Joi.string().optional(),
  totalYards: Joi.string().optional(),
  unitSize: Joi.string()
    .pattern(/^\d{1,4}[xX]\d{1,4}$/)
    .required()
    .messages({
      "any.required": "Unit size is required",
      "string.pattern.base": "Unit size must be in 'LxB' format (e.g. 23X54)",
    }),
  belongsTo: Joi.string().required().messages({
    "any.required": "BelongsTo is required",
  }),
  unitStatus: Joi.string()
    .valid("Available", "Sold", "Booked", "Transferred")
    .default("Available")
    .messages({
      "any.only": "Unit status must be one of Available, Sold, Booked, or Transferred",
    }),
  soldBy: Joi.string()
    .valid("Associate", "direct", "Employee", "Reference")
    .messages({
      "any.only": "SoldBy must be Associate, direct, Employee, or Reference",
    }),
  customerMobile: Joi.number()
    .min(1000000000)
    .max(9999999999)
    .optional()
    .messages({
      "number.min": "Customer mobile must be a valid 10-digit number",
      "number.max": "Customer mobile must be a valid 10-digit number",
    }),

  baseUnitPrice: Joi.number().required().messages({
    "any.required": "Base unit price is required",
    "number.base": "Base unit price must be a number",
  }),

  sellingPrice: Joi.number().required().messages({
    "any.required": "Selling price is required",
    "number.base": "Selling price must be a number",
  }),

  associateName: Joi.string().required().messages({
    "any.required": "Associate name is required",
  }),

  associateMobile: Joi.number()
    .min(1000000000)
    .max(9999999999)
    .required()
    .messages({
      "any.required": "Associate mobile number is required",
      "number.min": "Associate mobile must be a valid 10-digit number",
      "number.max": "Associate mobile must be a valid 10-digit number",
    }),

  associateCommission: Joi.number().optional(),
  commissionPercentage: Joi.string().optional(),
});
