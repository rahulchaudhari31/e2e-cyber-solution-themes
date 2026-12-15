import nodemailer from 'nodemailer'
import { getEnvConfig, isSmtpEnabled } from '../config/env.js'

export class MailDeliveryError extends Error {
  constructor(message, { code = 'EMAIL_DELIVERY_FAILED', statusCode = 503, cause } = {}) {
    super(message)
    this.name = 'MailDeliveryError'
    this.code = code
    this.statusCode = statusCode
    this.cause = cause
  }
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function wrapEmailLayout({ badge, heading, intro, bodyHtml, footerNote }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(heading)}</title>
</head>
<body style="margin:0;padding:0;background-color:#050505;color:#f6f2e9;font-family:'DM Sans',Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#050505;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#0e0e0e;border:1px solid rgba(246,242,233,0.16);border-radius:18px;overflow:hidden;">
          <tr>
            <td style="height:4px;background:linear-gradient(90deg,#ff6a1a 0%,#ffb83d 50%,#22d66f 100%);"></td>
          </tr>
          <tr>
            <td style="padding:28px 32px 18px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="font-size:18px;font-weight:700;letter-spacing:-0.02em;color:#f6f2e9;">
                    E2E <span style="color:#ff6a1a;">Cyber Solutions</span>
                  </td>
                  <td align="right">
                    <span style="display:inline-block;padding:5px 12px;border-radius:999px;background-color:rgba(34,214,111,0.14);border:1px solid rgba(34,214,111,0.45);color:#22d66f;font-size:11px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;">
                      ${escapeHtml(badge)}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 32px 24px;">
              <h1 style="margin:0 0 12px;font-size:26px;line-height:1.2;font-weight:600;color:#f6f2e9;">
                ${escapeHtml(heading)}
              </h1>
              <p style="margin:0 0 22px;font-size:15px;line-height:1.6;color:rgba(246,242,233,0.74);">
                ${escapeHtml(intro)}
              </p>
              ${bodyHtml}
            </td>
          </tr>
          <tr>
            <td style="padding:20px 32px;background-color:#090909;border-top:1px solid rgba(246,242,233,0.12);">
              <p style="margin:0 0 6px;font-size:12px;line-height:1.5;color:rgba(246,242,233,0.58);">
                ${escapeHtml(footerNote)}
              </p>
              <p style="margin:0;font-size:12px;line-height:1.5;color:rgba(246,242,233,0.45);">
                E2E Cyber Solutions &middot; 1204b Stratford Road, Birmingham, B28 8HN &middot; <span style="color:#ff6a1a;">0121 271 0369</span>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

function buildDetailRows(rows) {
  return rows
    .filter(([, value]) => value !== undefined && value !== null && String(value).trim() !== '')
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid rgba(246,242,233,0.1);color:rgba(246,242,233,0.56);font-size:12px;text-transform:uppercase;letter-spacing:0.08em;width:140px;vertical-align:top;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:10px 14px;border-bottom:1px solid rgba(246,242,233,0.1);color:#f6f2e9;font-size:14px;line-height:1.5;">
            ${escapeHtml(value)}
          </td>
        </tr>`,
    )
    .join('')
}

export function renderContactNotificationEmail(enquiry) {
  const details = buildDetailRows([
    ['Reference', enquiry.id],
    ['Name', enquiry.name],
    ['Email', enquiry.email],
    ['Phone', enquiry.phone || 'Not provided'],
    ['Company', enquiry.company || 'Not provided'],
    ['Service', enquiry.service],
    ['Budget', enquiry.budget || 'Not specified'],
  ])

  const bodyHtml = `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#151515;border:1px solid rgba(246,242,233,0.14);border-radius:12px;overflow:hidden;margin-bottom:20px;">
      ${details}
    </table>
    <div style="padding:16px 18px;background-color:rgba(255,106,26,0.08);border-left:3px solid #ff6a1a;border-radius:8px;">
      <div style="font-size:11px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:#ff6a1a;margin-bottom:8px;">
        Project Message
      </div>
      <p style="margin:0;font-size:14px;line-height:1.65;color:#f6f2e9;white-space:pre-line;">${escapeHtml(enquiry.message)}</p>
    </div>`

  return wrapEmailLayout({
    badge: 'New Enquiry',
    heading: `New enquiry from ${enquiry.name}`,
    intro: 'A visitor submitted the contact form on e2ecybersolutions.com.',
    bodyHtml,
    footerNote: `Reply directly to this email to respond to ${enquiry.name} (${enquiry.email}).`,
  })
}

export function renderContactAutoReplyEmail(enquiry) {
  const summary = buildDetailRows([
    ['Service', enquiry.service],
    ['Budget', enquiry.budget || 'To be discussed'],
    ['Reference', enquiry.id],
  ])

  const bodyHtml = `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#151515;border:1px solid rgba(34,214,111,0.28);border-radius:12px;overflow:hidden;margin-bottom:20px;">
      ${summary}
    </table>
    <div style="padding:16px 18px;background-color:rgba(34,214,111,0.08);border-left:3px solid #22d66f;border-radius:8px;">
      <p style="margin:0;font-size:14px;line-height:1.6;color:#f6f2e9;">
        Need to speak sooner? Call our Birmingham studio on <strong style="color:#ff6a1a;">0121 271 0369</strong> (Mon–Fri, 9am–6pm) or reply directly to this email.
      </p>
    </div>`

  return wrapEmailLayout({
    badge: 'Confirmed',
    heading: `Thanks for getting in touch, ${enquiry.name}.`,
    intro: 'We have received your message and a member of the E2E Cyber Solutions team will reply within one working day.',
    bodyHtml,
    footerNote: 'You received this automated confirmation because you submitted an enquiry on our website.',
  })
}

export function renderNewsletterNotificationEmail(subscription) {
  const bodyHtml = `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#151515;border:1px solid rgba(246,242,233,0.14);border-radius:12px;overflow:hidden;">
      ${buildDetailRows([
        ['Subscriber', subscription.email],
        ['Reference', subscription.id],
        ['Source', subscription.source || 'Footer Newsletter'],
      ])}
    </table>`

  return wrapEmailLayout({
    badge: 'Newsletter',
    heading: 'New newsletter subscriber',
    intro: 'Someone signed up for updates via the E2E Cyber Solutions website.',
    bodyHtml,
    footerNote: 'Stored in the enquiries archive for your mailing list.',
  })
}

export function renderNewsletterAutoReplyEmail() {
  const bodyHtml = `
    <div style="padding:16px 18px;background-color:rgba(255,106,26,0.08);border-left:3px solid #ff6a1a;border-radius:8px;">
      <p style="margin:0;font-size:14px;line-height:1.6;color:#f6f2e9;">
        Expect occasional notes on digital strategy, web engineering, and creative launches — no noise, no spam.
      </p>
    </div>`

  return wrapEmailLayout({
    badge: 'Subscribed',
    heading: 'You are on the list.',
    intro: 'Thanks for subscribing to updates from E2E Cyber Solutions.',
    bodyHtml,
    footerNote: 'If you ever want to opt out, reply to info@e2ecybersolutions.com.',
  })
}

function createTransporter(config) {
  return nodemailer.createTransport({
    host: config.smtp.host,
    port: config.smtp.port,
    secure: config.smtp.secure,
    auth: {
      user: config.smtp.user,
      pass: config.smtp.pass,
    },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
  })
}

export async function sendContactEmails(enquiry, { transporter: customTransporter } = {}) {
  const config = getEnvConfig()

  if (!customTransporter && !isSmtpEnabled(config)) {
    throw new MailDeliveryError(
      'Email delivery is currently unavailable (SMTP disabled). Your enquiry has been saved — please call us on 0121 271 0369 or email info@e2ecybersolutions.com.',
      { code: 'SMTP_DISABLED', statusCode: 503 },
    )
  }

  const transporter = customTransporter || createTransporter(config)
  const fromAddress = `"E2E Cyber Solutions" <${config.smtp.user || config.mailTo}>`

  try {
    await transporter.sendMail({
      from: fromAddress,
      to: config.mailTo,
      replyTo: enquiry.email,
      subject: `[E2E Contact] New enquiry from ${enquiry.name} — ${enquiry.service}`,
      text: [
        `Reference: ${enquiry.id}`,
        `Name: ${enquiry.name}`,
        `Email: ${enquiry.email}`,
        `Phone: ${enquiry.phone || 'Not provided'}`,
        `Company: ${enquiry.company || 'Not provided'}`,
        `Service: ${enquiry.service}`,
        `Budget: ${enquiry.budget || 'Not specified'}`,
        '',
        'Message:',
        enquiry.message,
      ].join('\n'),
      html: renderContactNotificationEmail(enquiry),
    })

    await transporter.sendMail({
      from: fromAddress,
      to: enquiry.email,
      replyTo: config.mailTo,
      subject: `We've received your message — E2E Cyber Solutions`,
      text: [
        `Hi ${enquiry.name},`,
        '',
        'Thanks for reaching out to E2E Cyber Solutions. We have received your enquiry and will respond within one working day.',
        '',
        `Service: ${enquiry.service}`,
        `Budget: ${enquiry.budget || 'To be discussed'}`,
        `Reference: ${enquiry.id}`,
        '',
        'E2E Cyber Solutions | 0121 271 0369 | info@e2ecybersolutions.com',
      ].join('\n'),
      html: renderContactAutoReplyEmail(enquiry),
    })
  } catch (error) {
    throw new MailDeliveryError(
      'We saved your enquiry, but could not send the confirmation email right now. Please call 0121 271 0369 or email info@e2ecybersolutions.com.',
      { code: 'EMAIL_DELIVERY_FAILED', statusCode: 502, cause: error },
    )
  }
}

export async function sendNewsletterEmails(subscription, { transporter: customTransporter } = {}) {
  const config = getEnvConfig()

  if (!customTransporter && !isSmtpEnabled(config)) {
    throw new MailDeliveryError(
      'Newsletter email confirmation is currently unavailable (SMTP disabled). Your address has been logged.',
      { code: 'SMTP_DISABLED', statusCode: 503 },
    )
  }

  const transporter = customTransporter || createTransporter(config)
  const fromAddress = `"E2E Cyber Solutions" <${config.smtp.user || config.mailTo}>`

  try {
    await transporter.sendMail({
      from: fromAddress,
      to: config.mailTo,
      replyTo: subscription.email,
      subject: `[E2E Newsletter] New subscriber: ${subscription.email}`,
      text: `New newsletter subscription from ${subscription.email} (ref: ${subscription.id}).`,
      html: renderNewsletterNotificationEmail(subscription),
    })

    await transporter.sendMail({
      from: fromAddress,
      to: subscription.email,
      replyTo: config.mailTo,
      subject: 'Subscribed to E2E Cyber Solutions updates',
      text: 'Thanks for subscribing to updates from E2E Cyber Solutions.',
      html: renderNewsletterAutoReplyEmail(),
    })
  } catch (error) {
    throw new MailDeliveryError(
      'We noted your email, but confirmation delivery failed right now. Please try again shortly.',
      { code: 'EMAIL_DELIVERY_FAILED', statusCode: 502, cause: error },
    )
  }
}
