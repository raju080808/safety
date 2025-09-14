import Joi from "joi";

export const associateJoiValidation = Joi.object({
  associateName: Joi.string().trim().required().messages({
    "string.empty": "Associate name is required",
  }),

  fatherName: Joi.string().trim().required().messages({
    "string.empty": "Father name is required",
  }),

  DOB: Joi.date().required().messages({
    "date.base": "DOB must be a valid date",
    "any.required": "DOB is required",
  }),

  associateMobile:Joi.number()
      .integer()
      .min(1000000000)
      .max(9999999999)
      .required()
      .messages({
        "number.base": "mobile must be a number",
        "number.min": "mobile must be a valid 10-digit number",
        "number.max": "mobile must be a valid 10-digit number",
        "any.required": "mobile is required",
      }) ,

  projectName: Joi.string().trim().required().messages({
    "string.empty": "Project name is required",
  }),

  address: Joi.string().trim().required().messages({
    "string.empty": "Address is required",
  }),

  associateEmail: Joi.string()
    .email()
    .pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)
    .required()
    .messages({
      "string.email": "Email must be valid",
      "any.required": "Email is required",
    }),

  pan: Joi.string()
    .pattern(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/)
    .required()
    .messages({
      "string.pattern.base": "PAN must be valid (e.g. ABCDE1234F)",
      "any.required": "PAN is required",
    }),

  adharNuber:Joi.number()
      .integer()
      .min(100000000000)
      .max(999999999999)
      .required()
      .messages({
        "number.base": "adhar must be a number",
        "number.min": "adhar must be a valid 10-digit number",
        "number.max": "adhar must be a valid 10-digit number",
        "any.required": "adhar is required",
      }),

  bankName: Joi.string().trim().required().messages({
    "string.empty": "Bank name is required",
  }),

  bankAccountNumber: Joi.string()
    .pattern(/^\d{9,18}$/)
    .required()
    .messages({
      "string.pattern.base": "Bank account number must be 9–18 digits",
      "any.required": "Bank account number is required",
    }),

  bankIfscCode: Joi.string()
    .pattern(/^[A-Z]{4}0[A-Z0-9]{6}$/)
    .required()
    .messages({
      "string.pattern.base": "Bank IFSC must be valid (e.g. HDFC0001234)",
      "any.required": "Bank IFSC code is required",
    }),
});
