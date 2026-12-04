import type { Scheduler } from '../units/scheduler'

type Entry = { readonly at: number; readonly task: () => void; cancelled: boolean }

/** A clock that only moves when the test says so. */
export type FakeScheduler = Scheduler & { readonly advance: (ms: number) => void; readonly pendingCount: () => number }

export const createFakeScheduler = (): FakeScheduler => {
  let now = 0
  const entries: Entry[] = []

  const due = (limit: number): Entry | undefined =>
    entries
      .filter((entry) => !entry.cancelled && entry.at <= limit)
      .sort((a, b) => a.at - b.at)[0]

  return {
    after: (delayMs, task) => {
      const entry: Entry = { at: now + delayMs, task, cancelled: false }
      entries.push(entry)
      return () => {
        entry.cancelled = true
      }
    },
    advance: (ms) => {
      const limit = now + ms
      for (let next = due(limit); next !== undefined; next = due(limit)) {
        now = next.at
        next.cancelled = true
        next.task()
      }
      now = limit
    },
    pendingCount: () => entries.filter((entry) => !entry.cancelled).length,
  }
}
