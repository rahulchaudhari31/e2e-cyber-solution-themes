import { content } from './content'

export const aboutPage = {
  seo: {
    title: 'About E2E Cyber Solutions',
    description: 'An integrated web development, marketing and creative agency connecting strategy, design and technology.',
  },
  title: 'Creative chaos, connected.',
  breadcrumb: ['Home', 'About'],
  intro: 'We are the missing link between ambitious ideas and the systems that make them work in the real world.',
  labels: {
    statement: 'What we are',
    mission: 'Mission & values',
    process: 'How we work',
    team: 'The people behind it',
  },
  statement: 'An integrated web development, marketing and creative agency.',
  statementBody:
    'One team, one brief, one standard. We connect strategy, design, engineering and growth so the work does not fall apart between disciplines.',
  missingLink: {
    heading: 'The missing link',
    paragraphs: [
      'Most businesses do not have an idea problem. They have a connection problem: the strategy does not reach the design, the design does not survive development, and the launch never informs what comes next.',
      'E2E Cyber Solutions exists to close that gap. We work across the whole journey, from the first question to the fifth iteration, with the same clarity and care at every stage.',
    ],
  },
  mission: {
    heading: 'Our mission',
    body: 'Make serious digital work feel simpler, braver and more useful — for the people building it and the people it is built for.',
  },
  values: [
    {
      title: 'Creative',
      body: 'We look for the sharper idea, then make it practical enough to ship.',
      icon: 'spark',
    },
    {
      title: 'Strategic',
      body: 'Every decision starts with the commercial problem and the audience in mind.',
      icon: 'compass',
    },
    {
      title: 'Reliable',
      body: 'Clear communication, honest timelines and work that holds up after launch.',
      icon: 'shield',
    },
    {
      title: 'Result-driven',
      body: 'We measure what changed, not just what we made.',
      icon: 'bolt',
    },
  ],
  team: [
    { name: 'Placeholder Name', role: 'Strategy Director', gradient: ['#FF6A1A', '#6B2400'] },
    { name: 'Placeholder Name', role: 'Creative Director', gradient: ['#FFB83D', '#6B2E00'] },
    { name: 'Placeholder Name', role: 'Head of Development', gradient: ['#22D66F', '#053E20'] },
    { name: 'Placeholder Name', role: 'Growth Lead', gradient: ['#7C3AED', '#160A38'] },
  ],
  process: content.process,
}

export const contactPage = {
  seo: {
    title: 'Contact E2E Cyber Solutions',
    description: 'Talk to E2E Cyber Solutions about strategy, design, development, marketing and ongoing support.',
  },
  title: content.getStarted.heading,
  breadcrumb: ['Home', 'Contact'],
  intro: content.getStarted.paragraphs[0],
  details: content.getStarted.cards,
  secondary: content.getStarted.paragraphs[1],
}
