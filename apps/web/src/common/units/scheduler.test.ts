import { createScheduler } from './scheduler'

describe(createScheduler, () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('runs the task after the delay', () => {
    const task = vi.fn()

    createScheduler().after(1600, task)
    vi.advanceTimersByTime(1599)
    expect(task).not.toHaveBeenCalled()
    vi.advanceTimersByTime(1)

    expect(task).toHaveBeenCalledTimes(1)
  })

  it('does not run the task once cancelled', () => {
    const task = vi.fn()

    const cancel = createScheduler().after(1600, task)
    cancel()
    vi.advanceTimersByTime(5000)

    expect(task).not.toHaveBeenCalled()
  })
})
