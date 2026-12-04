import { Option } from '@detaditya/gado'
import { getStageId, type Stage } from './stage'
import type { StageId } from './stage-id'

// --- Unit ---

/** Every stage in the order the hero plays them. It is never empty, the last one is the terminal stage. */
export type StageCatalog = readonly [Stage, ...Stage[]]

// --- Private ---

const DEFAULT_TAIL = 'Engineer'

const STAGES: StageCatalog = [
  {
    id: 'frontend',
    label: 'Frontend',
    word: 'Frontend',
    tail: DEFAULT_TAIL,
    caption: 'Layout, state and the pixels people touch',
    holdMs: 2500,
    wordFit: 1,
    accent: 'ui',
  },
  {
    id: 'backend',
    label: 'Backend',
    word: 'Backend',
    tail: DEFAULT_TAIL,
    caption: 'Services, data and the contracts between them',
    holdMs: 2500,
    wordFit: 1,
    accent: 'srv',
  },
  {
    id: 'aiNative',
    label: 'AI-native',
    word: 'AI-native',
    tail: DEFAULT_TAIL,
    caption: 'Models built into the product, not bolted on',
    holdMs: 2500,
    wordFit: 1,
    accent: 'ai',
  },
  {
    id: 'functional',
    label: 'Functional',
    word: 'Functional',
    tail: 'Programmer',
    caption: 'Pure functions, immutable data, composition',
    holdMs: 2500,
    wordFit: 0.86,
    accent: 'fn',
  },
  {
    id: 'architecture',
    label: 'Architecture',
    word: 'Software',
    tail: 'Architect',
    caption: 'Boundaries, layers and the cost of change',
    holdMs: 2500,
    wordFit: 1,
    accent: 'ar',
  },
  {
    id: 'fullstack',
    label: 'Fullstack',
    word: 'Fullstack',
    tail: DEFAULT_TAIL,
    caption: 'The whole system, designed as one',
    holdMs: 2200,
    wordFit: 1,
    accent: 'leaf',
  },
]

// --- Constructors ---

export const createStageCatalog = (): StageCatalog => STAGES

// --- Selectors ---

/** The stage the hero ends on and rests at. */
export const getTerminalStage = (catalog: StageCatalog): Stage => catalog.reduce((_, stage) => stage)

export const findStageById = (catalog: StageCatalog, id: StageId): Option<Stage> =>
  Option.fromNullable(catalog.find((stage) => getStageId(stage) === id))
