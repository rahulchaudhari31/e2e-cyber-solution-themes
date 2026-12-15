import { Router } from 'express'
import { matchedData } from 'express-validator'
import {
  contactValidationRules,
  handleValidationErrors,
  rejectBotsSilently,
} from '../middleware/validators.js'
import { sendContactEmails } from '../services/mailService.js'
import { storageService } from '../services/storageService.js'

export function createContactRouter({ rateLimiter, transporter, storage = storageService } = {}) {
  const router = Router()

  const middlewares = [
    ...(rateLimiter ? [rateLimiter] : []),
    rejectBotsSilently,
    ...contactValidationRules,
    handleValidationErrors,
  ]

  router.post('/', ...middlewares, async (req, res, next) => {
    try {
      const clean = matchedData(req, { includeOptionals: false })
      const enquiry = await storage.saveEnquiry({
        type: 'contact',
        name: clean.name,
        email: clean.email,
        phone: clean.phone || '',
        company: clean.company || '',
        service: clean.service,
        budget: clean.budget || '',
        message: clean.message,
      })

      try {
        await sendContactEmails(enquiry, { transporter })
        await storage.updateEnquiry(enquiry.id, { deliveryStatus: 'sent' })

        return res.status(201).json({
          ok: true,
          message: 'Thank you — your message has been sent and a confirmation email is on its way.',
          data: {
            id: enquiry.id,
            deliveryStatus: 'sent',
          },
        })
      } catch (mailError) {
        await storage.updateEnquiry(enquiry.id, {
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
