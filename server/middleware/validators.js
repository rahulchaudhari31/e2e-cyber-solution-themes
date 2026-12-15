import { body, validationResult } from 'express-validator'

const HONEYPOT_FIELDS = ['website', 'honeypot', '_gotcha']

/**
 * Silently accepts and drops bot submissions that populate hidden honeypot fields.
 */
export function rejectBotsSilently(req, res, next) {
  const payload = req.body && typeof req.body === 'object' ? req.body : {}
  const triggered = HONEYPOT_FIELDS.some((field) => {
    const val = payload[field]
    return typeof val === 'string' && val.trim().length > 0
  })

  if (triggered) {
    return res.status(200).json({
      ok: true,
      message: 'Thank you. Your submission has been received.',
    })
  }

  return next()
}

export const contactValidationRules = [
  body('name')
    .exists({ values: 'falsy' })
    .withMessage('Please enter your name.')
    .bail()
    .isString()
    .trim()
    .stripLow()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters.'),

  body('email')
    .exists({ values: 'falsy' })
    .withMessage('Please enter your email address.')
    .bail()
    .isString()
    .trim()
    .isEmail()
    .withMessage('Please enter a valid email address.')
    .normalizeEmail({ gmail_remove_dots: false }),

  body('phone')
    .optional({ values: 'falsy' })
    .isString()
    .trim()
    .stripLow()
    .isLength({ min: 6, max: 30 })
    .withMessage('Please enter a valid phone number (6–30 characters).')
    .matches(/^[+\d\s().-]+$/)
    .withMessage('Phone number contains invalid characters.'),

  body('company')
    .optional({ values: 'falsy' })
    .isString()
    .trim()
    .stripLow()
    .isLength({ max: 120 })
    .withMessage('Company name must be under 120 characters.'),

  body('service')
    .exists({ values: 'falsy' })
    .withMessage('Please select a service you are interested in.')
    .bail()
    .isString()
    .trim()
    .stripLow()
    .isLength({ min: 2, max: 120 })
    .withMessage('Please select a valid service.'),

  body('budget')
    .optional({ values: 'falsy' })
    .isString()
    .trim()
    .stripLow()
    .isLength({ max: 80 })
    .withMessage('Budget selection is invalid.'),

  body('message')
    .exists({ values: 'falsy' })
    .withMessage('Please tell us a little about your project.')
    .bail()
    .isString()
    .trim()
    .stripLow(true)
    .isLength({ min: 10, max: 2000 })
    .withMessage('Message must be between 10 and 2000 characters.'),
]

export const newsletterValidationRules = [
  body('email')
    .exists({ values: 'falsy' })
    .withMessage('Please enter an email address.')
    .bail()
    .isString()
    .trim()
    .isEmail()
    .withMessage('Please enter a valid email address.')
    .normalizeEmail({ gmail_remove_dots: false }),
]

export function handleValidationErrors(req, res, next) {
  const result = validationResult(req)
  if (result.isEmpty()) {
    return next()
  }

  const fieldErrors = {}
  for (const err of result.array({ onlyFirstError: true })) {
    if (err.type === 'field' && err.path) {
      fieldErrors[err.path] = err.msg
    }
  }

  return res.status(400).json({
    ok: false,
    error: {
      code: 'VALIDATION_ERROR',
      message: 'Please check the highlighted fields and try again.',
      fields: fieldErrors,
    },
  })
}
