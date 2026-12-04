// --- Unit ---

export type EmploymentKind = 'fullTime' | 'partTime'

// --- Selectors ---

export const EMPLOYMENT_KIND_LABEL: Readonly<Record<EmploymentKind, string>> = {
  fullTime: 'Full time',
  partTime: 'Part time',
}
