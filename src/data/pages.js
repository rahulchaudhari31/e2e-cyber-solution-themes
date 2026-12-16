import { content } from './content'
export const aboutPage = {
  seo: { title: 'About E2E Cyber Solutions', description: 'An integrated web development, marketing and creative agency connecting strategy, design and technology.' },
  title: 'Creative chaos, connected.',
  breadcrumb: ['Home', 'About'],
  intro: 'We are the missing link between ambitious ideas and the systems that make them work in the real world.',
  labels: { statement: 'What we are', mission: 'Mission & values', process: 'How we work', team: 'The people behind it' },
  statement: 'An integrated web development, marketing and creative agency.',
  statementBody: 'One team, one brief, one standard. We connect strategy, design, engineering and growth so the work does not fall apart between disciplines.',
  missingLink: {
    heading: 'The missing link',
    paragraphs: [
      'Most businesses do not have an idea problem. They have a connection problem: the strategy does not reach the design, the design does not survive development, and the launch never informs what comes next.',
      'E2E Cyber Solutions exists to close that gap. We work across the whole journey, from the first question to the fifth iteration, with the same clarity and care at every stage.',
    ],
  },
  mission: { heading: 'Our mission', body: 'Make serious digital work feel simpler, braver and more useful — for the people building it and the people it is built for.' },
  values: [
    { title: 'Creative', body: 'We look for the sharper idea, then make it practical enough to ship.', icon: 'spark' },
    { title: 'Strategic', body: 'Every decision starts with the commercial problem and the audience in mind.', icon: 'compass' },
    { title: 'Reliable', body: 'Clear communication, honest timelines and work that holds up after launch.', icon: 'shield' },
    { title: 'Result-driven', body: 'We measure what changed, not just what we made.', icon: 'bolt' },
  ],
  team: [
    { name: 'Team Member', role: 'Strategy Director', gradient: ['#FF6A1A', '#6B2400'] },
    { name: 'Team Member', role: 'Creative Director', gradient: ['#FFB83D', '#6B2E00'] },
    { name: 'Team Member', role: 'Head of Development', gradient: ['#22D66F', '#053E20'] },
    { name: 'Team Member', role: 'Growth Lead', gradient: ['#7C3AED', '#160A38'] },
  ],
  process: content.process,
}

export const contactPage = {
  seo: { title: 'Contact E2E Cyber Solutions', description: 'Talk to E2E Cyber Solutions about strategy, design, development, marketing and ongoing support.' },
  title: "Let's talk.",
  breadcrumb: ['Home', 'Contact'],
  intro: 'Tell us where you are going and what is getting in the way. We will come back with a clear next step.',
  secondary: 'Prefer the direct route? Call, email, or drop by the studio. We reply within one working day.',
  details: [
    { title: 'Call Us', lines: ['0121 271 0369', 'Mon-Fri, 9am-6pm'], href: 'tel:01212710369', icon: 'phone' },
    { title: 'Write Us', lines: ['info@e2ecybersolutions.com', 'Replies within one working day'], href: 'mailto:info@e2ecybersolutions.com', icon: 'mail' },
    { title: 'Visit Us', lines: ['1204b Stratford Road', 'Birmingham, B28 8HN'], href: 'https://www.google.com/maps/search/?api=1&query=1204b+Stratford+Road+Birmingham+B28+8HN', icon: 'pin' },
  ],
  hours: [
    { day: 'Monday - Friday', time: '9:00am - 6:00pm' },
    { day: 'Saturday', time: 'By appointment' },
    { day: 'Sunday', time: 'Closed' },
  ],
  budgetRanges: ['Under £2,500', '£2,500 - £5,000', '£5,000 - £10,000', '£10,000 - £25,000', '£25,000+', 'Not sure yet'],
}
