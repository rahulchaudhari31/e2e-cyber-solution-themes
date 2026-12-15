import rateLimit from 'express-rate-limit'

/**
 * Limits form submissions (contact + newsletter) to 5 requests per 15 minutes per IP.
 */
export function createFormRateLimiter({ max = 5, windowMs = 15 * 60 * 1000 } = {}) {
  return rateLimit({
    windowMs,
    max,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    handler: (_req, res) => {
      res.status(429).json({
        ok: false,
        error: {
          code: 'RATE_LIMITED',
          message: 'Too many requests from this IP. Please wait 15 minutes before trying again.',
        },
      })
    },
  })
}
