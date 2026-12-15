import { Router } from 'express'
import { matchedData } from 'express-validator'
import {
  handleValidationErrors,
  newsletterValidationRules,
  rejectBotsSilently,
} from '../middleware/validators.js'
import { sendNewsletterEmails } from '../services/mailService.js'
import { storageService } from '../services/storageService.js'

export function createNewsletterRouter({ rateLimiter, transporter, storage = storageService } = {}) {
  const router = Router()

  const middlewares = [
    ...(rateLimiter ? [rateLimiter] : []),
    rejectBotsSilently,
    ...newsletterValidationRules,
    handleValidationErrors,
  ]

  router.post('/', ...middlewares, async (req, res, next) => {
    try {
      const clean = matchedData(req, { includeOptionals: false })
      const subscription = await storage.saveEnquiry({
        type: 'newsletter',
        email: clean.email,
        source: 'footer',
      })

      try {
        await sendNewsletterEmails(subscription, { transporter })
        await storage.updateEnquiry(subscription.id, { deliveryStatus: 'sent' })

        return res.status(201).json({
          ok: true,
          message: 'Subscribed — check your inbox for confirmation.',
          data: {
            id: subscription.id,
            deliveryStatus: 'sent',
          },
        })
      } catch (mailError) {
        await storage.updateEnquiry(subscription.id, {
          deliveryStatus: 'failed',
          deliveryError: mailError.code || 'EMAIL_DELIVERY_FAILED',
        })
        mailError.fallbackSaved = true
        mailError.expose = true
        return next(mailError)
      }
    } catch (error) {
      return next(error)
    }
  })

  return router
}
