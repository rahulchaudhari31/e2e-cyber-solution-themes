import path from 'node:path'
import { fileURLToPath } from 'node:url'
import dotenv from 'dotenv'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '../..')
const serverDir = path.resolve(__dirname, '..')

// Load root .env first, then allow server/.env to override if present
dotenv.config({ path: path.join(rootDir, '.env') })
dotenv.config({ path: path.join(serverDir, '.env'), override: true })

export const PATHS = {
  rootDir,
  serverDir,
  defaultEnquiriesFile: path.join(serverDir, 'data', 'enquiries.json'),
}

/**
 * Reads runtime configuration dynamically from process.env so tests
 * and environment updates take effect without restarting the module cache.
 */
export function getEnvConfig() {
  const port = Number.parseInt(process.env.PORT || '5000', 10)
  const smtpPort = Number.parseInt(process.env.SMTP_PORT || '587', 10)
  const clientOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)

  return {
    nodeEnv: process.env.NODE_ENV || 'development',
    isProduction: process.env.NODE_ENV === 'production',
    port: Number.isNaN(port) ? 5000 : port,
    clientOrigins,
    smtp: {
      host: (process.env.SMTP_HOST || '').trim(),
      port: Number.isNaN(smtpPort) ? 587 : smtpPort,
      user: (process.env.SMTP_USER || '').trim(),
      pass: (process.env.SMTP_PASS || '').trim(),
      secure: smtpPort === 465 || process.env.SMTP_SECURE === 'true',
    },
    mailTo: (process.env.MAIL_TO || 'info@e2ecybersolutions.com').trim(),
    enquiriesFile: process.env.ENQUIRIES_FILE_PATH || PATHS.defaultEnquiriesFile,
  }
}

export function isSmtpEnabled(config = getEnvConfig()) {
  const { host, user, pass } = config.smtp
  return Boolean(host && user && pass)
}
