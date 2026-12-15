import fs from 'node:fs'
import path from 'node:path'
import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import morgan from 'morgan'
import { getEnvConfig, PATHS } from './config/env.js'
import { createFormRateLimiter } from './middleware/rateLimiter.js'
import { apiNotFoundHandler, errorHandler } from './middleware/errorHandler.js'
import { createHealthRouter } from './routes/health.js'
import { createContactRouter } from './routes/contact.js'
import { createNewsletterRouter } from './routes/newsletter.js'

function resolveClientDistDir() {
  const candidates = [
    path.join(PATHS.rootDir, 'client', 'dist'),
    path.join(PATHS.rootDir, 'dist'),
  ]

  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, 'index.html'))) {
      return dir
    }
  }
  return null
}

export function createApp({ formRateLimitMax = 5, transporter, storage } = {}) {
  const config = getEnvConfig()
  const app = express()

  app.set('trust proxy', 1)

  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'", "'unsafe-inline'"],
          styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
          fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
          imgSrc: ["'self'", 'data:', 'https:'],
          frameSrc: ["'self'", 'https://www.google.com', 'https://maps.google.com'],
          connectSrc: ["'self'"],
        },
      },
      crossOriginEmbedderPolicy: false,
    }),
  )

  app.use(
    cors({
      origin(origin, callback) {
        // Allow same-origin / CLI / curl requests without an Origin header
        if (!origin) return callback(null, true)
        if (config.clientOrigins.includes(origin) || config.clientOrigins.includes('*')) {
          return callback(null, true)
        }
        const err = new Error(`Origin ${origin} is not allowed by CORS.`)
        err.code = 'CORS_ORIGIN_DENIED'
        return callback(err)
      },
      credentials: true,
    }),
  )

  app.use(express.json({ limit: '10kb' }))

  if (config.nodeEnv !== 'test') {
    app.use(morgan(config.isProduction ? 'combined' : 'dev'))
  }

  const formRateLimiter = createFormRateLimiter({ max: formRateLimitMax })

  app.use('/api/health', createHealthRouter())
  app.use('/api/contact', createContactRouter({ rateLimiter: formRateLimiter, transporter, storage }))
  app.use('/api/newsletter', createNewsletterRouter({ rateLimiter: formRateLimiter, transporter, storage }))
  app.use('/api', apiNotFoundHandler)

  if (config.isProduction) {
    const distDir = resolveClientDistDir()
    if (distDir) {
      app.use(express.static(distDir))
      app.get('*', (req, res, next) => {
        if (req.path.startsWith('/api')) return next()
        return res.sendFile(path.join(distDir, 'index.html'))
      })
    }
  }

  app.use(errorHandler)

  return app
}
