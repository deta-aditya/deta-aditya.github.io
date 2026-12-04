import { createContext, useContext, type PropsWithChildren } from 'react'
import type { Display } from '../units/display'

const DisplayContext = createContext<Display | null>(null)

type DisplayProviderProps = PropsWithChildren<{ display: Display }>

export const DisplayProvider = ({ display, children }: DisplayProviderProps) => (
  <DisplayContext.Provider value={display}>{children}</DisplayContext.Provider>
)

export const useDisplay = (): Display => {
  const context = useContext(DisplayContext)
  if (context === null) throw new Error('useDisplay must be used within DisplayProvider')
  return context
}
