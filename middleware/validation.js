const Joi = require("joi");

const email = Joi.string()
.trim()
.lowercase()
.email()
.required()
.messages({
  "string.empty": "Email is required",
  "string.email": "Please provide a valid email address",
  "any.required": "Email is required",
});
