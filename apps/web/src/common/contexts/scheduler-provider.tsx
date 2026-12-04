import { createContext, useContext, type PropsWithChildren } from 'react'
import type { Scheduler } from '../units/scheduler'

const SchedulerContext = createContext<Scheduler | null>(null)

type SchedulerProviderProps = PropsWithChildren<{ scheduler: Scheduler }>

export const SchedulerProvider = ({ scheduler, children }: SchedulerProviderProps) => (
  <SchedulerContext.Provider value={scheduler}>{children}</SchedulerContext.Provider>
)

export const useScheduler = (): Scheduler => {
  const context = useContext(SchedulerContext)
  if (context === null) throw new Error('useScheduler must be used within SchedulerProvider')
  return context
}
