const { body, validationResult } = require("express-validator");
const validateRegistration = [
  body("fullName")
    .trim()
    .notEmpty()
    .withMessage("Full name is required")
    .isLength({ max: 100 })
    .withMessage("Full name must be less than 100 characters"),
  body("email")
    .isEmail()
    .withMessage("Please enter a valid email")
    .normalizeEmail(),
  body("password")
    .isLength({ min: 10 })
    .withMessage("Password must be at least 10 characters long") // Increase length for better security
    .matches(/\d/)
    .withMessage("Password must contain at least one number")
    .matches(/[a-z]/)
    .withMessage("Password must contain at least one lowercase letter")
    .matches(/[A-Z]/)
    .withMessage("Password must contain at least one uppercase letter")
    .matches(/[@$!%*?&]/)
    .withMessage("Password must contain at least one special character")
    .not()
    .contains(body("email"))
    .withMessage("Password cannot contain the email address")
    .not()
    .contains(body("fullName"))
    .withMessage("Password cannot contain the full name")
    .trim()
    .escape(),
];

module.exports = validateRegistration;
