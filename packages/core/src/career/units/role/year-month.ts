// --- Unit ---

type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12

export type YearMonth = {
  readonly year: number
  readonly month: Month
}

// --- Private ---

const MONTH_NAME: Readonly<Record<Month, string>> = {
  1: 'January',
  2: 'February',
  3: 'March',
  4: 'April',
  5: 'May',
  6: 'June',
  7: 'July',
  8: 'August',
  9: 'September',
  10: 'October',
  11: 'November',
  12: 'December',
}

const NEXT_MONTH: Readonly<Record<Month, Month>> = {
  1: 2,
  2: 3,
  3: 4,
  4: 5,
  5: 6,
  6: 7,
  7: 8,
  8: 9,
  9: 10,
  10: 11,
  11: 12,
  12: 1,
}

// --- Selectors ---

export const getYear = (yearMonth: YearMonth): number => yearMonth.year

/** Counts months from year 0, so the distance between two months is a subtraction. */
export const toMonthIndex = (yearMonth: YearMonth): number => yearMonth.year * 12 + yearMonth.month - 1

/** For example "August 2024". */
export const getYearMonthLabel = (yearMonth: YearMonth): string => `${MONTH_NAME[yearMonth.month]} ${yearMonth.year}`

// --- Transformers ---

export const getNextMonth = (yearMonth: YearMonth): YearMonth => ({
  year: yearMonth.month === 12 ? yearMonth.year + 1 : yearMonth.year,
  month: NEXT_MONTH[yearMonth.month],
})
