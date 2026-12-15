// Copy for the services beyond the homepage matches is draft text to replace with the client's real copy from the old site.

import { content } from './content'

const homeCopy = Object.fromEntries(content.services.cards.map((card) => [card.id, card.description]))

export const serviceCategories = [
  {
    slug: 'design-and-development',
    title: 'Design & Development',
    summary: 'Fast, resilient digital products, built around real behaviour and clean systems.',
    icon: 'code',
    shapeIndex: 2,
    palette: 0.5,
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    summary: 'Positioning, acquisition and measurement that turn attention into demand.',
    icon: 'target',
    shapeIndex: 0,
    palette: 0.1,
  },
  {
    slug: 'creative',
    title: 'Creative',
    summary: 'Identity, stories and visual systems that make a brand impossible to ignore.',
    icon: 'spark',
    shapeIndex: 4,
    palette: 0.9,
  },
]

function makeApproach(category) {
  if (category === 'design-and-development') {
    return [
      { title: 'Discover', body: 'We map the problem, the audience and the constraints before choosing a route.' },
      { title: 'Design', body: 'Structure, interfaces and prototypes take shape quickly so the work can be tested.' },
      { title: 'Build', body: 'We engineer the system with performance, accessibility and security built in.' },
      { title: 'Improve', body: 'After launch we measure, tune and extend the product as real usage arrives.' },
    ]
  }

  if (category === 'digital-marketing') {
    return [
      { title: 'Audit', body: 'We establish what is working, what is leaking and where the clearest opportunity sits.' },
      { title: 'Plan', body: 'Targets, channels, messages and measurement are agreed before spend begins.' },
      { title: 'Launch', body: 'Campaigns and content go live in tight cycles with room to learn quickly.' },
      { title: 'Optimise', body: 'We read the evidence, cut waste and compound the activity that converts.' },
    ]
  }

  return [
    { title: 'Listen', body: 'We learn the brand, the audience and the commercial job the work needs to do.' },
    { title: 'Explore', body: 'Territories, language and visual directions are tested before we commit.' },
    { title: 'Make', body: 'The chosen idea becomes a complete, flexible system ready for every channel.' },
    { title: 'Apply', body: 'We roll the work out with guidelines and assets that keep it consistent.' },
  ]
}

function makeService({ slug, category, title, tagline, intro, features, faqs, relatedServices, icon }) {
  return {
    slug,
    category,
    title,
    tagline,
    intro,
    features,
    approach: makeApproach(category),
    faqs,
    relatedServices,
    icon,
  }
}

export const services = [
  makeService({
    slug: 'web-development',
    category: 'design-and-development',
    title: 'Web Development',
    tagline: homeCopy.development,
    intro: homeCopy.development,
    features: [
      'Semantic, accessible front-end builds',
      'Headless and traditional CMS integration',
      'Core Web Vitals and performance budgets',
      'Secure forms, authentication and APIs',
      'Analytics and event tracking ready from day one',
    ],
    faqs: [
      { question: 'What technologies do you build with?', answer: 'We choose the stack around the product: React and Node.js for applications, WordPress or Shopify where a managed platform is the better fit.' },
      { question: 'Will the site be fast on mobile?', answer: 'Yes. Performance budgets, responsive images and lean code are part of the build process, not an afterthought.' },
      { question: 'Can you work with our existing brand?', answer: 'Absolutely. We can build to your current guidelines, or refine them with you where the system needs to stretch.' },
    ],
    relatedServices: ['web-design', 'ecommerce', 'cms'],
    icon: 'code',
  }),
  makeService({
    slug: 'web-design',
    category: 'design-and-development',
    title: 'Web Design',
    tagline: homeCopy['web-design'],
    intro: homeCopy['web-design'],
    features: [
      'Discovery-led information architecture',
      'High-fidelity responsive page designs',
      'Reusable component libraries',
      'Interaction and motion direction',
      'Developer-ready design specifications',
    ],
    faqs: [
      { question: 'Do you design in Figma?', answer: 'Yes, and we hand over organised, component-based files that developers can use immediately.' },
      { question: 'Can you redesign only one page?', answer: 'We can, though we will always check that a single-page change does not break the wider system.' },
      { question: 'How do you measure a good design?', answer: 'Clarity, speed of understanding and the ability to move a visitor to the next useful action.' },
    ],
    relatedServices: ['web-development', 'branding', 'graphic-design'],
    icon: 'layout',
  }),
  makeService({
    slug: 'mobile-app-design-and-development',
    category: 'design-and-development',
    title: 'Mobile App Design & Development',
    tagline: 'Useful mobile products that feel native to the people who use them.',
    intro: 'We design and build mobile experiences around real moments of need, then keep them fast, accessible and simple to maintain across releases.',
    features: [
      'Product definition and user journeys',
      'iOS and Android interface systems',
      'Clickable prototypes and usability testing',
      'Cross-platform or native development',
      'App store assets and launch support',
    ],
    faqs: [
      { question: 'Do you build native or cross-platform apps?', answer: 'Both. We recommend the approach based on performance needs, timeline and long-term maintenance.' },
      { question: 'Can you design from our existing product?', answer: 'Yes. We can extend an established system or modernise it without losing what users already know.' },
      { question: 'Do you support apps after launch?', answer: 'We do, with maintenance plans covering updates, monitoring and feature releases.' },
    ],
    relatedServices: ['web-development', 'web-design', 'digital-strategy'],
    icon: 'phone',
  }),
  makeService({
    slug: 'ecommerce',
    category: 'design-and-development',
    title: 'Ecommerce',
    tagline: 'Commerce experiences built to make buying feel obvious.',
    intro: 'From first impression to checkout, we shape commerce systems that reduce friction, communicate value and support repeat growth.',
    features: [
      'Shopify and custom storefront builds',
      'Product information architecture',
      'Checkout and payment integration',
      'Conversion-focused design patterns',
      'Catalogue, inventory and CRM connections',
    ],
    faqs: [
      { question: 'Which platform do you recommend?', answer: 'Shopify suits most fast-moving catalogues. We recommend a custom build when the buying journey needs something genuinely different.' },
      { question: 'Can you migrate our existing store?', answer: 'Yes. We plan migrations carefully so products, orders, redirects and search visibility survive the move.' },
      { question: 'Will you help after launch?', answer: 'We can stay on for optimisation, merchandising support and iterative conversion work.' },
    ],
    relatedServices: ['web-development', 'web-design', 'email-marketing'],
    icon: 'layout',
  }),
  makeService({
    slug: 'cms',
    category: 'design-and-development',
    title: 'CMS',
    tagline: 'Content systems your team can actually enjoy using.',
    intro: 'We build flexible content-management foundations that make publishing simple for editors and predictable for developers.',
    features: [
      'WordPress and headless CMS setup',
      'Custom content models and fields',
      'Editor training and documentation',
      'Workflow, roles and approvals',
      'Migration from legacy systems',
    ],
    faqs: [
      { question: 'Will our team need developers to publish?', answer: 'No. We design the editing experience around the way your team works and document it clearly.' },
      { question: 'Can you migrate years of content?', answer: 'Yes. We audit, map and clean content before migration so the new system starts tidy.' },
      { question: 'Is a headless CMS right for us?', answer: 'Only if you need content across multiple products or channels. Otherwise a managed CMS is often simpler.' },
    ],
    relatedServices: ['web-development', 'wordpress', 'content-writing'],
    icon: 'code',
  }),
  makeService({
    slug: 'wordpress',
    category: 'design-and-development',
    title: 'WordPress',
    tagline: 'Fast, secure WordPress builds without the usual bloat.',
    intro: 'We turn WordPress into a disciplined, high-performance platform: clean themes, sensible plugins and an editing experience built around your team.',
    features: [
      'Custom theme and block development',
      'Plugin auditing and simplification',
      'Security hardening and updates',
      'Speed optimisation and caching',
      'Editor training and support plans',
    ],
    faqs: [
      { question: 'Is WordPress secure?', answer: 'When maintained properly, yes. We reduce plugin sprawl, harden access and set up update routines.' },
      { question: 'Can you fix an existing slow site?', answer: 'Yes. We audit the stack, remove bottlenecks and rebuild the parts holding performance back.' },
      { question: 'Do you offer ongoing care?', answer: 'We do, including updates, backups, monitoring and small improvements.' },
    ],
    relatedServices: ['cms', 'web-development', 'website-management'],
    icon: 'code',
  }),
  makeService({
    slug: 'website-management',
    category: 'design-and-development',
    title: 'Website Management',
    tagline: 'Reliable care for the site you have already built.',
    intro: 'Our management plans keep websites secure, current and improving, so your team can focus on the business rather than plugin updates.',
    features: [
      'Core, theme and plugin updates',
      'Uptime and performance monitoring',
      'Backups and restore testing',
      'Security scanning and fixes',
      'Monthly improvement hours',
    ],
    faqs: [
      { question: 'What is included in management?', answer: 'Updates, monitoring, backups, security checks and a clear monthly record of what changed.' },
      { question: 'Do you manage sites you did not build?', answer: 'Yes, after a short audit to understand the codebase and any existing risks.' },
      { question: 'Can you help with urgent issues?', answer: 'Yes. Priority response is included in higher-tier plans.' },
    ],
    relatedServices: ['wordpress', 'web-development', 'seo'],
    icon: 'support',
  }),
  makeService({
    slug: 'digital-strategy',
    category: 'digital-marketing',
    title: 'Digital Strategy',
    tagline: homeCopy.marketing,
    intro: homeCopy.marketing,
    features: [
      'Market, audience and competitor analysis',
      'Positioning and message architecture',
      'Channel and budget planning',
      'Measurement frameworks and dashboards',
      'Quarterly prioritised roadmaps',
    ],
    faqs: [
      { question: 'What do we get at the end?', answer: 'A clear roadmap: who you are targeting, what you are saying, where you are investing and how you will measure it.' },
      { question: 'Is this only for large budgets?', answer: 'No. The point is to make smaller budgets work harder by focusing on the right activity.' },
      { question: 'Can you work with our internal team?', answer: 'Yes. We often act as the strategic layer alongside internal marketing and sales teams.' },
    ],
    relatedServices: ['seo', 'ppc-management', 'content-writing'],
    icon: 'target',
  }),
  makeService({
    slug: 'seo',
    category: 'digital-marketing',
    title: 'SEO Optimization',
    tagline: homeCopy['seo-optimization'],
    intro: homeCopy['seo-optimization'],
    features: [
      'Technical audits and fixes',
      'Keyword and intent mapping',
      'Site architecture and internal linking',
      'Content briefs and optimisation',
      'Authority building and reporting',
    ],
    faqs: [
      { question: 'How long does SEO take?', answer: 'Early technical wins can land quickly, but durable organic growth usually builds over three to six months.' },
      { question: 'Do you guarantee rankings?', answer: 'No one can honestly guarantee rankings. We focus on the work that reliably improves visibility and conversions.' },
      { question: 'Can you work with our existing content?', answer: 'Yes. We audit what exists, improve what can rank and create new pages where the gaps are clear.' },
    ],
    relatedServices: ['digital-strategy', 'content-writing', 'analytics-or-growth-marketing'],
    icon: 'search',
  }),
  makeService({
    slug: 'analytics-or-growth-marketing',
    category: 'digital-marketing',
    title: 'Analytics & Growth Marketing',
    tagline: 'Clear numbers, fast experiments and growth you can explain.',
    intro: 'We connect the dots between channels, content and conversion so every decision is grounded in evidence rather than guesswork.',
    features: [
      'Analytics setup and data cleaning',
      'Conversion tracking and dashboards',
      'Funnel and cohort analysis',
      'Experiment design and reporting',
      'Growth sprints with clear hypotheses',
    ],
    faqs: [
      { question: 'Can you fix broken tracking?', answer: 'Yes. We start by auditing events, tags and definitions, then rebuild a measurement layer you can trust.' },
      { question: 'What is a growth sprint?', answer: 'A focused cycle where we choose one constraint, test a small set of ideas and keep what works.' },
      { question: 'Do you need access to our data tools?', answer: 'We work with your existing stack where possible and recommend additions only when they earn their place.' },
    ],
    relatedServices: ['seo', 'ppc-management', 'digital-strategy'],
    icon: 'bolt',
  }),
  makeService({
    slug: 'ppc-management',
    category: 'digital-marketing',
    title: 'PPC Management',
    tagline: 'Paid campaigns with tighter targeting and less waste.',
    intro: 'We structure, launch and refine paid campaigns around outcomes, with reporting that shows what every pound is doing.',
    features: [
      'Google Ads and paid social setup',
      'Keyword, audience and creative testing',
      'Landing page alignment',
      'Budget pacing and bid management',
      'Transparent weekly reporting',
    ],
    faqs: [
      { question: 'Which paid channels do you manage?', answer: 'Google Ads, Microsoft Ads and the major paid social platforms.' },
      { question: 'Do you write the ads too?', answer: 'Yes, including copy, creative briefs and landing page recommendations.' },
      { question: 'How quickly can we start?', answer: 'After a short audit and account access, most campaigns can be live within two weeks.' },
    ],
    relatedServices: ['digital-strategy', 'analytics-or-growth-marketing', 'social-media'],
    icon: 'target',
  }),
  makeService({
    slug: 'social-media',
    category: 'digital-marketing',
    title: 'Social Media',
    tagline: 'Social presence with a point of view and a purpose.',
    intro: 'We build social systems that sound like your brand, show up consistently and support the wider marketing plan.',
    features: [
      'Channel strategy and content pillars',
      'Content calendars and production',
      'Community management',
      'Paid social amplification',
      'Performance reporting',
    ],
    faqs: [
      { question: 'Which platforms should we use?', answer: 'Only the ones where your audience actually spends time. We audit first and recommend a focused set.' },
      { question: 'Can you create the assets?', answer: 'Yes. We can produce copy, graphics and short-form video from a single campaign idea.' },
      { question: 'Do you manage replies and messages?', answer: 'We can, with a clear tone-of-voice guide and escalation rules.' },
    ],
    relatedServices: ['content-writing', 'graphic-design', 'ppc-management'],
    icon: 'spark',
  }),
  makeService({
    slug: 'email-marketing',
    category: 'digital-marketing',
    title: 'Email Marketing',
    tagline: 'Email that earns its place in the inbox.',
    intro: 'We build lifecycle email programmes that are useful, well-timed and connected to the rest of your customer journey.',
    features: [
      'Lifecycle and automation mapping',
      'Segmentation and personalisation',
      'Template design and build',
      'Copywriting and subject-line testing',
      'Deliverability and performance reporting',
    ],
    faqs: [
      { question: 'Can you work with our ESP?', answer: 'Yes. We work with common platforms including Mailchimp, HubSpot, Klaviyo and SendGrid.' },
      { question: 'Do you write the emails?', answer: 'Yes, from welcome sequences to campaign sends and abandoned-basket flows.' },
      { question: 'How do you improve open and click rates?', answer: 'Through better targeting, clearer subject lines, testing and consistent list hygiene.' },
    ],
    relatedServices: ['content-writing', 'ecommerce', 'analytics-or-growth-marketing'],
    icon: 'mail',
  }),
  makeService({
    slug: 'branding',
    category: 'creative',
    title: 'Branding',
    tagline: homeCopy.branding,
    intro: homeCopy.branding,
    features: [
      'Positioning and brand foundations',
      'Identity systems and guidelines',
      'Verbal identity and tone of voice',
      ' Launch and rollout assets',
      'Brand architecture and naming',
    ],
    faqs: [
      { question: 'What does a full brand project include?', answer: 'Strategy, naming where needed, visual identity, verbal identity, guidelines and launch assets.' },
      { question: 'Can you refresh rather than rebrand?', answer: 'Yes. We can evolve an existing identity while protecting the equity it already has.' },
      { question: 'Will we get editable files?', answer: 'Yes. You receive organised source files and clear guidelines for internal and external use.' },
    ],
    relatedServices: ['web-design', 'graphic-design', 'content-writing'],
    icon: 'spark',
  }),
  makeService({
    slug: 'content-writing',
    category: 'creative',
    title: 'Content Writing',
    tagline: homeCopy.content,
    intro: homeCopy.content,
    features: [
      'Website and landing page copy',
      'Brand tone-of-voice guides',
      'Blog articles and long-form content',
      'Campaign and email copy',
      'Editing and content strategy',
    ],
    faqs: [
      { question: 'Do you write technical content?', answer: 'Yes. We work with subject-matter experts to turn complex information into clear, usable copy.' },
      { question: 'Can you write in our existing voice?', answer: 'Absolutely. We start with your current material and build a voice guide if one does not exist.' },
      { question: 'Do you also publish the content?', answer: 'We can format and load content into your CMS, with metadata and internal links included.' },
    ],
    relatedServices: ['branding', 'seo', 'social-media'],
    icon: 'pen',
  }),
  makeService({
    slug: 'graphic-design',
    category: 'creative',
    title: 'Graphic Design',
    tagline: 'Visual work that keeps a brand consistent everywhere it appears.',
    intro: 'We design the everyday assets that make a brand recognisable: documents, campaigns, presentations, packaging and digital graphics.',
    features: [
      'Campaign and social graphics',
      'Reports, decks and documents',
      'Packaging and print collateral',
      'Presentation and template systems',
      'Artwork production and QA',
    ],
    faqs: [
      { question: 'Do you handle print production?', answer: 'Yes. We prepare print-ready files and work with trusted printers when needed.' },
      { question: 'Can you use our existing templates?', answer: 'Yes. We can work inside your system and improve the templates as we go.' },
      { question: 'What turnaround should we expect?', answer: 'It depends on scope, but routine assets can often be turned around within a few working days.' },
    ],
    relatedServices: ['branding', 'web-design', 'videos'],
    icon: 'layout',
  }),
  makeService({
    slug: 'videos',
    category: 'creative',
    title: 'Videos',
    tagline: 'Short, sharp video that earns attention and explains the point.',
    intro: 'We concept, script and produce video for the places your audience actually watches: websites, social feeds, campaigns and presentations.',
    features: [
      'Concept, script and storyboards',
      'Filming and direction',
      'Editing and motion graphics',
      'Captions and platform-ready versions',
      'Thumbnail and rollout assets',
    ],
    faqs: [
      { question: 'Can you film remotely?', answer: 'Yes. We can direct remote shoots and build polished videos from supplied footage.' },
      { question: 'Do you write scripts?', answer: 'Yes, from short social scripts to longer explainer narratives.' },
      { question: 'What formats do you deliver?', answer: 'Whatever the channel needs, including 16:9, 9:16, 1:1 and loop-friendly cutdowns.' },
    ],
    relatedServices: ['graphic-design', 'social-media', 'content-writing'],
    icon: 'spark',
  }),
]

export function getServiceBySlug(slug) {
  return services.find((service) => service.slug === slug)
}

export function getCategoryBySlug(slug) {
  return serviceCategories.find((category) => category.slug === slug)
}

export function getServicesByCategory(categorySlug) {
  return services.filter((service) => service.category === categorySlug)
}

export function getRelatedServices(service) {
  if (!service) return []
  return service.relatedServices
    .map((slug) => getServiceBySlug(slug))
    .filter(Boolean)
}
