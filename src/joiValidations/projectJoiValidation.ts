import joi from 'joi';
export const projectJoiValidation=joi.object({
    projectName:joi.string().required().min(2).max(100).messages({
    "any.required": "Project name is required",
    "string.empty": "Project name should not be empty",
    "string.min": "Project name should have at least 2 characters",
    "string.max": "Project name should not exceed 100 characters",
    }),
    startDate:joi.date().required().messages({
        "any.required":"staet date is required",
        "date.base": "Start date must be a valid date",
    }),
    projectType:joi.valid("Apartments", "Commercial", "Form Land Plots", "Independent House","Open Plots","Villas")
    .required()
    .messages({
      "any.only": "Project type must be one of Residential, Commercial, Mixed, or Other",
      "any.required": "Project type is required"
    }),
     projectStatus: joi.string()
    .valid("Just Launched", "Lauching Soon", "Sold Out", "Ready To Occupy","On Sale","Under Construction")
    .required()
    .messages({
      "any.only": "Project status must be one of Planned, Ongoing, Completed, or On Hold",
      "any.required": "Project status is required"
    }),
     totalProjectArea: joi.string()
    .required()
    .messages({
      "string.empty": "Total project area should not be empty",
      "any.required": "Total project area is required"
    }),
     city: joi.string()
    .required()
    .messages({
      "string.empty": "City should not be empty",
      "any.required": "City is required"
    }),

  district: joi.string()
    .required()
    .messages({
      "string.empty": "District should not be empty",
      "any.required": "District is required"
    }),

    address: joi.string()
    .required()
    .messages({
      "string.empty": "Address should not be empty",
      "any.required": "Address is required"
    }),
    owner: joi.string()
    .required()
    .messages({
      "string.empty": "Owner should not be empty",
      "any.required": "Owner is required"
    }),

   approvedBy: joi.string()
    .allow("", null)
    .messages({
      "string.base": "ApprovedBy must be a string"
    }),

   description: joi.string()
    .allow("", null)
    .messages({
      "string.base": "Description must be a string"
    }),

  promter: joi.string()
    .required()
    .messages({
      "string.empty": "Promoter should not be empty",
      "any.required": "Promoter is required"
    }),

  landOwner: joi.string()
    .required()
    .messages({
      "string.empty": "Land owner should not be empty",
      "any.required": "Land owner is required"
    }),

  builderName: joi.string()
    .required()
    .messages({
      "string.empty": "Builder name should not be empty",
      "any.required": "Builder name is required"
    }),

  surveyNumber: joi.string()
    .required()
    .messages({
      "string.empty": "Survey number should not be empty",
      "any.required": "Survey number is required"
    }),

  totalUnits: joi.number()
    .integer()
    .min(1)
    .required()
    .messages({
      "number.base": "Total units must be a number",
      "number.min": "Total units must be at least 1",
      "any.required": "Total units is required"
    }),

  avalableUnits: joi.number()
    .integer()
    .min(0)
    .required()
    .messages({
      "number.base": "Available units must be a number",
      "number.min": "Available units cannot be negative",
      "any.required": "Available units is required"
    }),

  mandal: joi.string()
    .required()
    .messages({
      "string.empty": "Mandal should not be empty",
      "any.required": "Mandal is required"
    }),

  taluka: joi.string()
    .required()
    .messages({
      "string.empty": "Taluka should not be empty",
      "any.required": "Taluka is required"
    }),

  village: joi.string()
    .required()
    .messages({
      "string.empty": "Village should not be empty",
      "any.required": "Village is required"
    })
});