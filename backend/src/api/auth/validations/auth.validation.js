import { body } from 'express-validator';

// Each body(...) call is middleware that reads req.body.firstName and runs the checks in order. Each .withMessage() attaches an error message to the check just before it.
//generally we are recording errors

export const registerValidation = [
  body('firstName')
    .notEmpty()
    .withMessage('First name is required')
    .isString()
    .withMessage('First name must be a string')
    .isLength({ min: 3 })
    .withMessage('First name must be at least 3 characters long'),
  body('lastName')
    .notEmpty()
    .withMessage('Last name is required')
    .isString()
    .withMessage('Last name must be a string')
    .isLength({ min: 3 })
    .withMessage('Last name must be at least 3 characters long'),
  body('email')
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('A valid email address is required')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 10, max: 128 })
    .withMessage('Password must be between 10 and 128 characters')
    .bail()
    .matches(/[a-z]/).withMessage('Password must include a lowercase letter')
    .bail()
    .matches(/[A-Z]/).withMessage('Password must include an uppercase letter')
    .bail()
    .matches(/[0-9]/).withMessage('Password must include a number')
    .bail()
    .matches(/[^A-Za-z0-9]/).withMessage('Password must include a special character'),
];

export const loginValidation = [
  body('email')
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('A valid email address is required')
    .normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];

export const googleLoginValidation = [
  // Google Identity Services supplies the ID token in the credential field.
  body('credential')
    .isString()
    .withMessage('A valid Google credential is required')
    .notEmpty()
    .withMessage('A valid Google credential is required'),
];

export const requestPasswordResetValidation = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('A valid email address is required')
    .normalizeEmail(),
];

export const resetPasswordValidation = [
  body('token')
    .isString()
    .withMessage('A valid password reset token is required')
    .matches(/^[a-f0-9]{64}$/i)
    .withMessage('A valid password reset token is required'),
  body('password')
    .isString()
    .withMessage('Password is required')
    .isLength({ min: 10, max: 128 })
    .withMessage('Password must be between 10 and 128 characters')
    .bail()
    .matches(/[a-z]/).withMessage('Password must include a lowercase letter')
    .bail()
    .matches(/[A-Z]/).withMessage('Password must include an uppercase letter')
    .bail()
    .matches(/[0-9]/).withMessage('Password must include a number')
    .bail()
    .matches(/[^A-Za-z0-9]/).withMessage('Password must include a special character'),
];
