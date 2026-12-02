const { body } = require('express-validator');

const registerValidator = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required.')
    .isLength({ min: 2 })
    .withMessage('Name must be at least 2 characters long.'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email address is required.')
    .isEmail()
    .withMessage('Please enter a valid email address.')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required.')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long.'),
];

const loginValidator = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email address is required.')
    .isEmail()
    .withMessage('Please provide a valid email address.'),
  body('password').notEmpty().withMessage('Password is required.'),
];

const goalValidator = [
  body('target')
    .trim()
    .notEmpty()
    .withMessage('Target description is required and cannot be empty.'),
];

const workoutValidator = [
  body('exercise_id')
    .notEmpty()
    .withMessage('Please select a valid exercise from the library.'),
  body('duration')
    .notEmpty()
    .withMessage('Duration is required.')
    .isFloat({ min: 1 })
    .withMessage('Duration must be a positive number of at least 1 minute.'),
];

module.exports = {
  registerValidator,
  loginValidator,
  goalValidator,
  workoutValidator,
};
