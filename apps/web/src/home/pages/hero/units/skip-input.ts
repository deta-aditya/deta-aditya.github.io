import { Union, type InferUnion } from '@detaditya/yamin'

// --- Unit ---

export type SkipInput = InferUnion<typeof SkipInput>

// --- Constructors ---

/** What the visitor did that might mean "skip the intro". The same name holds the type and its constructors. */
export const SkipInput = Union((data) => ({
  keyPressed: data<{ readonly key: string }>(),
  wheeled: data<{ readonly deltaY: number }>(),
  swiped: data<{ readonly startY: number; readonly currentY: number }>(),
}))
