import fs from 'node:fs'
import path from 'node:path'

const site = (process.env.VITE_SITE_URL || 'https://www.e2ecybersolutions.com').replace(/\/$/, '')
const routes = [
  '/',
  '/about',
  '/services',
  '/contact',
  '/services/design-and-development',
  '/services/digital-marketing',
  '/services/creative',
  '/services/web-development',
  '/services/web-design',
  '/services/mobile-app-design-and-development',
  '/services/ecommerce',
  '/services/cms',
  '/services/wordpress',
  '/services/website-management',
  '/services/digital-strategy',
  '/services/seo',
  '/services/analytics-or-growth-marketing',
  '/services/ppc-management',
  '/services/social-media',
  '/services/email-marketing',
  '/services/branding',
  '/services/content-writing',
  '/services/graphic-design',
  '/services/videos',
]

const now = new Date().toISOString().slice(0, 10)
const urls = routes
  .map((r) => {
    const loc = `${site}${r === '/' ? '' : r}`
    const priority = r === '/' ? '1.0' : r.split('/').length <= 2 ? '0.8' : '0.7'
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${now}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`
  })
  .join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`

fs.mkdirSync('public', { recursive: true })
fs.writeFileSync(path.join('public', 'sitemap.xml'), xml)
fs.writeFileSync(path.join('public', 'robots.txt'), robots)
console.log(`Generated sitemap (${routes.length} routes) and robots.txt`)
