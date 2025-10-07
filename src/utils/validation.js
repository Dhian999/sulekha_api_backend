const Joi = require('joi');

const userSchema = Joi.object({
  name: Joi.string()
    .min(3)
    .max(100)
    .required()
    .messages({
      "string.base": "Name must be a string",
      "string.empty": "Name is required",
      "string.min": "Name must be at least 3 characters long",
      "string.max": "Name cannot exceed 100 characters",
      "any.required": "Name is required"
    }),

  email: Joi.string()
    .email()
    .required()
    .messages({
      "string.base": "Email must be a string",
      "string.email": "Invalid email format",
      "any.required": "Email is required"
    }),

  phone: Joi.string()
    .pattern(/^[0-9]{10}$/)
    .required()
    .messages({
      "string.empty": "Phone number is required",
      "string.pattern.base": "Phone number must be 10 digits"
    }),

  gender: Joi.string()
    .valid('male', 'female', 'other')
    .required()
    .messages({
      "any.only": "Gender must be male, female, or other",
      "any.required": "Gender is required"
    }),

  dob: Joi.date()
    .less('now')
    .required()
    .messages({
      "date.base": "Date of birth must be a valid date",
      "date.less": "Date of birth must be in the past",
      "any.required": "Date of birth is required"
    }),

  dateOfJoining: Joi.date()
    .less('now')
    .required()
    .messages({
      "date.base": "Date of joining must be a valid date",
      "date.less": "Date of joining must be in the past",
      "any.required": "Date of joining is required"
    }),

  role: Joi.string()
    .min(2)
    .max(50)
    .required()
    .messages({
      "string.empty": "Role is required",
      "string.min": "Role must be at least 2 characters",
      "string.max": "Role cannot exceed 50 characters",
      "any.required": "Role is required"
    }),

  status: Joi.boolean()
    .required()
    .messages({
      "boolean.base": "Status must be true or false",
      "any.required": "Status is required"
    }),

  avatarUrl: Joi.string().allow(null).optional(),
  languages: Joi.array()
    .items(Joi.string().valid('English', 'Tamil', 'Hindi'))
    .default([]),
  skills: Joi.array()
    .items(Joi.string().min(1).max(50))
    .default([])
    .messages({
      "array.base": "Skills must be an array of strings",
      "string.base": "Each skill must be a string",
      "string.min": "Skill must be at least 1 character",
      "string.max": "Skill cannot exceed 50 characters"
    })
});

module.exports = { userSchema };
