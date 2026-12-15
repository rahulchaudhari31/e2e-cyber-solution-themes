import { Router } from 'express'
import { getEnvConfig, isSmtpEnabled } from '../config/env.js'

export function createHealthRouter() {
  const router = Router()

  router.get('/', (_req, res) => {
    const config = getEnvConfig()
    res.json({
      ok: true,
      data: {
        status: 'ok',
        environment: config.nodeEnv,
        uptimeSeconds: Math.round(process.uptime()),
        timestamp: new Date().toISOString(),
        smtpConfigured: isSmtpEnabled(config),
        storage: 'json',
      },
    })
  })

  return router
}
