// --- Unit ---

/** A key figure of a role, such as "80%+" with the words that explain it. */
export type Stat = {
  readonly figure: string
  readonly label: string
}

// --- Selectors ---

export const getStatFigure = (stat: Stat): string => stat.figure

export const getStatLabel = (stat: Stat): string => stat.label
