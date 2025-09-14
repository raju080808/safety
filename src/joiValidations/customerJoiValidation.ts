import Joi from "joi";

export const customerJoiValidation = Joi.object({
  customerName: Joi.string()
    .required()
    .min(2)
    .max(100)
    .messages({
      "any.required": "Customer name is required",
      "string.empty": "Customer name should not be empty",
      "string.min": "Customer name should have at least 2 characters",
      "string.max": "Customer name should not exceed 100 characters",
    }),

  mobile: Joi.string()
    .pattern(/^[6-9]\d{9}$/)
    .required()
    .messages({
      "any.required": "Mobile number is required",
      "string.empty": "Mobile number should not be empty",
      "string.pattern.base": "Mobile must be a valid 10-digit number starting with 6–9",
    }),

  projectName: Joi.string()
    .required()
    .messages({
      "any.required": "Project name is required",
      "string.empty": "Project name should not be empty",
    }),

  unitNumber: Joi.number()
    .integer()
    .min(1)
    .required()
    .messages({
      "any.required": "Unit number is required",
      "number.base": "Unit number must be a number",
      "number.min": "Unit number must be at least 1",
    }),

  customerEmail: Joi.string()
    .email()
    .pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)
    .required()
    .messages({
      "string.email": "Customer email must be valid",
      "string.pattern.base": "Customer email format is invalid",
      "any.required": "Customer email is required",
      "string.empty": "Customer email should not be empty",
    }),
});
