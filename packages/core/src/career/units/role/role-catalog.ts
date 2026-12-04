import { createEndedAt, createOngoingEnd } from './role-end'
import type { Role } from './role'
import type { RoleIndex } from './role-index'

// --- Unit ---

/** Every role, newest first. It is never empty. */
export type RoleCatalog = readonly [Role, ...Role[]]

// --- Private ---

// Newest role first.
const ROLES: RoleCatalog = [
  {
    shortName: 'Kredivo',
    title: 'Senior Fullstack Engineer',
    organization: 'PT Finaccel Finance Indonesia (Kredivo)',
    place: 'Jakarta',
    employmentKind: 'fullTime',
    start: { year: 2024, month: 8 },
    end: createOngoingEnd(),
    durationLabel: 'Over 2 years',
    accent: 'fn',
    highlights: [
      'Maintain 8+ front end and back end services across 3 squads (Growth, B2B International, Biller) for 4 markets: Indonesia, Thailand, the Philippines and Vietnam.',
      'Started the company design system, a private npm package with 20+ components used by every fullstack project, and wrote its governance and contribution guide.',
      'Automated design system publishing with JumpCloud SSO, Bitbucket Pipelines and AWS CodeArtifact, cutting 50% of the manual work.',
      'Reached 80%+ unit test coverage with a functional programming convention and Functional Core, Imperative Shell architecture.',
      'Supervised 10+ large projects end to end. A standard animator-to-frontend contract cut Rive project development time by 50%.',
      'As a Fullstack Guild core member, set quality standards for 20+ projects, ran a session for 100+ engineers and wrote 6+ knowledge base documents and 4+ shared libraries.',
    ],
    tools: ['React', 'TypeScript', 'Go', 'Express', 'Emotion', 'Storybook', 'Rive', 'AWS CodeArtifact', 'GitHub Copilot', 'Claude Code'],
    stats: [
      { figure: '8+', label: 'services maintained across 3 squads' },
      { figure: '20+', label: 'design system components' },
      { figure: '80%+', label: 'unit test coverage' },
      { figure: '50%', label: 'less Rive development time' },
    ],
  },
  {
    shortName: 'Habilis',
    title: 'Back End Engineer',
    organization: 'PT Habilis Solutions Indonesia',
    place: 'Jakarta',
    employmentKind: 'partTime',
    start: { year: 2023, month: 8 },
    end: createEndedAt({ year: 2025, month: 1 }),
    durationLabel: 'About 1.5 years',
    accent: 'srv',
    highlights: [
      'Built back end services for four products: an artist music royalty system, a B2B health consultation system, a micro e-commerce system and an online taxi service, with Node.js, TypeScript, Express and PostgreSQL.',
      'Integrated Stripe payments, Brevo email campaigns, Google Maps distance lookup, S3 file storage, Twilio SMS and WebSocket real-time updates.',
      'Designed maintainable, testable codebases around Functional Core, Imperative Shell and Clean Architecture, which reduced the effort of each feature change by 50%.',
    ],
    tools: ['Node.js', 'TypeScript', 'Express', 'PostgreSQL', 'Stripe', 'Twilio', 'WebSocket'],
    stats: [
      { figure: '4', label: 'products built' },
      { figure: '6', label: 'third party integrations' },
      { figure: '50%', label: 'less effort per feature change' },
    ],
  },
  {
    shortName: 'Tokopedia',
    title: 'Software Engineer, Web Platform & Back End',
    organization: 'PT GoTo Gojek Tokopedia (Tokopedia)',
    place: 'Jakarta',
    employmentKind: 'fullTime',
    start: { year: 2021, month: 7 },
    end: createEndedAt({ year: 2024, month: 8 }),
    durationLabel: 'About 3 years',
    accent: 'leaf',
    highlights: [
      'Built the TopAds Seller Dashboard front end, an ads platform dashboard that kept growing, with React, TypeScript, Emotion, Zustand and GraphQL.',
      'Built the TopAds Display Search back end in Go with NSQ, gRPC, PostgreSQL and ElasticSearch, with over 80% unit test coverage across both services.',
      'Introduced a clean architecture standard across 25+ modules.',
      'Standardized the TypeScript linter and configuration used by 20+ services across the company\'s front end.',
      'Contributed to the Tokopedia Academy mobile app in Flutter.',
      'Mentored a team of 3 fresh graduates to 4th place in the GoTo DevCamp 2023 hackathon.',
    ],
    tools: ['React', 'TypeScript', 'Go', 'GraphQL', 'gRPC', 'PostgreSQL', 'ElasticSearch', 'NSQ', 'Flutter', 'Jest'],
    stats: [
      { figure: '80%+', label: 'unit test coverage' },
      { figure: '25+', label: 'modules on clean architecture' },
      { figure: '20+', label: 'services on one TypeScript config' },
      { figure: '4th', label: 'place, GoTo DevCamp 2023' },
    ],
  },
  {
    shortName: 'Livein.id',
    title: 'IT Division Manager',
    organization: 'PT Kreasi Anak Dalam (Livein.id)',
    place: 'Jakarta',
    employmentKind: 'fullTime',
    start: { year: 2020, month: 11 },
    end: createEndedAt({ year: 2021, month: 3 }),
    durationLabel: '5 months',
    accent: 'ai',
    highlights: [
      'Managed a team of 7 engineers building a tourist app for Android and iOS, with a PostgreSQL database, a Laravel dashboard and a Go back end.',
      'Shipped the MVP in under 2 months, including the admin dashboard, a Midtrans transaction system and Google Maps integration.',
      'Cut 20% of the work effort with a standardized code base built for unit testing and scalability.',
    ],
    tools: ['Go', 'PostgreSQL', 'Laravel', 'Android', 'iOS'],
    stats: [
      { figure: '7', label: 'engineers managed' },
      { figure: '2 mo', label: 'to ship the MVP' },
      { figure: '20%', label: 'less work effort' },
    ],
  },
  {
    shortName: 'Procura',
    title: 'Front End Engineer',
    organization: 'PT Virkea Empresa Sistema (Procura)',
    place: 'Jakarta',
    employmentKind: 'fullTime',
    start: { year: 2019, month: 7 },
    end: createEndedAt({ year: 2020, month: 12 }),
    durationLabel: '1.5 years',
    accent: 'ui',
    highlights: [
      'Developed a procurement system, a core ERP component, for 20+ clients, including large businesses, national companies and multinational corporations, with AngularJS and CoffeeScript.',
      'Contributed to 10+ modules of the React and TypeScript procurement 2.0 research, to ship a more maintainable and standardized product.',
      'Contributed to 5+ back end tasks in Ruby on Rails.',
    ],
    tools: ['AngularJS', 'CoffeeScript', 'React', 'TypeScript', 'Ruby on Rails'],
    stats: [
      { figure: '20+', label: 'clients served' },
      { figure: '10+', label: 'React and TypeScript modules' },
      { figure: '5+', label: 'Ruby on Rails tasks' },
    ],
  },
]

// --- Constructors ---

export const createRoleCatalog = (): RoleCatalog => ROLES

// --- Selectors ---

export const countRoles = (catalog: RoleCatalog): number => catalog.length

/** The role at that position. An index past the end gives the newest role, so there is always an answer. */
export const getRoleAt = (catalog: RoleCatalog, index: RoleIndex): Role => catalog[index] ?? catalog[0]
