import { createFakeScheduler } from './fake-scheduler'

describe(createFakeScheduler, () => {
  it('runs tasks in time order as the clock advances', () => {
    const scheduler = createFakeScheduler()
    const ran: string[] = []
    scheduler.after(200, () => ran.push('late'))
    scheduler.after(100, () => ran.push('early'))

    scheduler.advance(150)
    scheduler.advance(100)

    expect(ran).toEqual(['early', 'late'])
  })

  it('does not run a cancelled task', () => {
    const scheduler = createFakeScheduler()
    const task = vi.fn()

    scheduler.after(100, task)()
    scheduler.advance(500)

    expect(task).not.toHaveBeenCalled()
  })

  it('counts the tasks still waiting', () => {
    const scheduler = createFakeScheduler()
    scheduler.after(100, () => {})
    scheduler.after(300, () => {})

    scheduler.advance(100)

    expect(scheduler.pendingCount()).toBe(1)
  })

  it('runs a task that a task schedules inside the window', () => {
    const scheduler = createFakeScheduler()
    const ran: string[] = []
    scheduler.after(100, () => scheduler.after(100, () => ran.push('nested')))

    scheduler.advance(250)

    expect(ran).toEqual(['nested'])
  })
})
