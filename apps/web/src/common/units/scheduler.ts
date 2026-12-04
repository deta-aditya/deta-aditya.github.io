// --- Unit ---

/** Runs a task later. Calling the returned function cancels it. */
export type Scheduler = {
  readonly after: (delayMs: number, task: () => void) => () => void
}

// --- Constructors ---

/** The real clock. Built once at startup, and replaced by a fake clock in tests. */
export const createScheduler = (): Scheduler => ({
  after: (delayMs, task) => {
    const id = setTimeout(task, delayMs)
    return () => clearTimeout(id)
  },
})
