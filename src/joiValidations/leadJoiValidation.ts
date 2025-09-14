import Joi from "joi";

export const leadJoiValidation = Joi.object({
  firstName: Joi.string().required().messages({
    "any.required": "First name is required",
    "string.empty": "First name should not be empty",
  }),
  lastName: Joi.string().required().messages({
    "any.required": "Last name is required",
    "string.empty": "Last name should not be empty",
  }),

  primaryMobile: Joi.number()
    .integer()
    .min(1000000000)
    .max(9999999999)
    .required()
    .messages({
      "number.base": "Primary mobile must be a number",
      "number.min": "Primary mobile must be a valid 10-digit number",
      "number.max": "Primary mobile must be a valid 10-digit number",
      "any.required": "Primary mobile is required",
    }),

  secondaryMobile: Joi.number()
    .integer()
    .min(1000000000)
    .max(9999999999)
    .required()
    .messages({
      "number.base": "Secondary mobile must be a number",
      "number.min": "Secondary mobile must be a valid 10-digit number",
      "number.max": "Secondary mobile must be a valid 10-digit number",
      "any.required": "Secondary mobile is required",
    }),

  email: Joi.string()
    .email()
    .pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)
    .required()
    .messages({
      "string.email": "Email must be a valid email address",
      "string.pattern.base": "Email format is invalid",
      "any.required": "Email is required",
      "string.empty": "Email should not be empty",
    }),

  company: Joi.string().required().messages({
    "any.required": "Company is required",
    "string.empty": "Company should not be empty",
  }),

  title: Joi.string().required().messages({
    "any.required": "Title is required",
    "string.empty": "Title should not be empty",
  }),

  leadSource: Joi.string()
    .valid("Web", "Phone Inquiry", "Partner Referral", "Purchased List", "other")
    .required()
    .messages({
      "any.only":
        'Lead source must be one of: "Web", "Phone Inquiry", "Partner Referral", "Purchased List", "other"',
      "any.required": "Lead source is required",
    }),

  annualRevenue: Joi.string().required().messages({
    "any.required": "Annual revenue is required",
    "string.empty": "Annual revenue should not be empty",
  }),

  projectName: Joi.string().required().messages({
    "any.required": "Project name is required",
    "string.empty": "Project name should not be empty",
  }),

  street: Joi.string().required().messages({
    "any.required": "Street is required",
    "string.empty": "Street should not be empty",
  }),

  city: Joi.string().required().messages({
    "any.required": "City is required",
    "string.empty": "City should not be empty",
  }),

  state: Joi.string().required().messages({
    "any.required": "State is required",
    "string.empty": "State should not be empty",
  }),

  postalCode: Joi.string()
    .pattern(/^\d{6}$/)
    .required()
    .messages({
      "any.required": "Postal code is required",
      "string.empty": "Postal code should not be empty",
      "string.pattern.base": "Postal code must be a valid 6-digit number",
    }),

  country: Joi.string().required().messages({
    "any.required": "Country is required",
    "string.empty": "Country should not be empty",
  }),

  leadStatus: Joi.string()
    .valid(
      "Open-Not Contacted",
      "Working-Contacted",
      "Closed-Converted",
      "Closed-Not Converted",
      "Site Visited"
    )
    .required()
    .messages({
      "any.required": "Lead status is required",
      "any.only":
        'Lead status must be one of: "Open-Not Contacted", "Working-Contacted", "Closed-Converted", "Closed-Not Converted", "Site Visited"',
    }),

  rating: Joi.string().required().messages({
    "any.required": "Rating is required",
    "string.empty": "Rating should not be empty",
  }),
});
