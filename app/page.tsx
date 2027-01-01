import Elias from '@/components/ui/elias-author-hero'
import type { EliasProps } from '@/components/ui/elias-author-hero'

const PORTFOLIO_PROPS: EliasProps = {
  brand: { name: 'JALIL', href: '#top' },
  navLinks: {
    left: [
      { label: 'Projects', href: 'https://github.com/jalilbeka?tab=repositories' },
      { label: 'DSS App', href: 'https://github.com/jalilbeka/TP-FINAL-DSS1' },
    ],
    right: [
      { label: 'Live Lab', href: 'https://web-test-ebon-mu.vercel.app' },
      { label: 'About', href: '#top', active: true },
    ],
  },
  navCta: { label: 'Contact', href: 'mailto:bekajelou@gmail.com' },
  navStatus: { label: 'Building', detail: 'Guelma, Algeria' },
  name: { first: 'Jalil', last: 'Bekakria' },
  intro: {
    roles: ['CS Student', 'Full-Stack', 'AI & Backend'],
    headline: ['Building clean systems', 'and web apps.'],
    description:
      'Software Engineering student at 8 May 1945 University in Guelma, crafting full-stack apps, backend APIs, and AI tools.',
  },
  portrait: {
    src: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/portrait.png`,
    alt: 'Portrait of Abdeldjalil Bekakria',
    width: 596,
    height: 682,
  },
  bookCard: {
    href: 'https://github.com/jalilbeka?tab=repositories',
    open: 'Open',
    close: 'Close and show the next project',
    folio: '01',
  },
  books: [
    {
      label: 'Featured Project',
      title: 'DSS University',
      coverLines: ['DSS', 'Univer-', 'sity'],
      topics: ['PHP', 'MySQL', 'WSM'],
      art: 'sunrise',
      colors: { cover: '#f8dccb', type: '#171412', spine: '#ff4829' },
      chapter: 'TP-FINAL-DSS1',
      chapterTitle: 'Decision Support',
      text: 'Multi-criteria academic orientation platform built with Weighted Sum Model (WSM), Chart.js, and Gemini AI.',
    },
    {
      label: 'Live on Vercel',
      title: 'Web Test',
      coverLines: ['Web', 'Test', 'Lab'],
      topics: ['React', 'Node.js'],
      art: 'lamp',
      colors: { cover: '#d3e3d2', type: '#171412', spine: '#52796f' },
      chapter: 'Full-Stack Lab',
      chapterTitle: 'Client & Server',
      text: 'Client-server web experiments featuring production deployment configs, CORS setup, and email integration.',
    },
    {
      label: 'Core Focus',
      title: 'AI & Backend',
      coverLines: ['AI &', 'Backend', 'Systems'],
      topics: ['Python', 'Next.js'],
      art: 'path',
      colors: { cover: '#e2daf0', type: '#171412', spine: '#6d597a' },
      chapter: '8 May 1945 Univ.',
      chapterTitle: 'Software Eng.',
      text: 'Exploring full-stack TypeScript architecture, REST APIs, relational data, and AI-assisted development.',
    },
    {
      label: 'Tech Stack',
      title: 'Languages & Tools',
      coverLines: ['C · Java', 'JS · PHP', 'Python'],
      topics: ['Git', 'Figma', 'Vercel'],
      art: 'days',
      colors: { cover: '#d3e6f1', type: '#171412', spine: '#457b9d' },
      chapter: '3rd Year ISIL',
      chapterTitle: 'Always Building',
      text: 'From C, Java, and PHP foundations to modern React, Tailwind CSS, and Next.js interfaces.',
    },
  ],
  letter: {
    eyebrow: 'Note to tomorrow',
    greeting: 'Hey future me,',
    stamp: 'In works',
    postmark: 'Guelma',
    seal: 'JB',
    sealing: 'Archiving for',
    counter: 'Note',
    messages: [
      'Always something in the works — ship small experiments, learn fast, and refine the craft.',
      'Keep every backend transparent, structured, and easy to reason about from schema to API.',
      'Combine solid software engineering fundamentals with modern AI workflows without losing clarity.',
      'From 8 May 1945 University to production deployments — build tools that solve real problems.',
    ],
  },
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com/jalilbeka' },
    { label: 'DSS Repo', href: 'https://github.com/jalilbeka/TP-FINAL-DSS1' },
    { label: 'Email', href: 'mailto:bekajelou@gmail.com' },
  ],
}

export default function Home() {
  return <Elias {...PORTFOLIO_PROPS} />
}
