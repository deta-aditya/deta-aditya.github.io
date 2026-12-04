// --- Unit ---

export type StageId = 'frontend' | 'backend' | 'aiNative' | 'functional' | 'architecture' | 'fullstack'

// --- Selectors ---

export const isFullstackStage = (id: StageId): boolean => id === 'fullstack'
