import { createContext, useContext, type PropsWithChildren } from 'react'
import type { Config } from '../units/config'

const ConfigContext = createContext<Config | null>(null)

type ConfigProviderProps = PropsWithChildren<{ config: Config }>

export const ConfigProvider = ({ config, children }: ConfigProviderProps) => (
  <ConfigContext.Provider value={config}>{children}</ConfigContext.Provider>
)

export const useConfig = (): Config => {
  const context = useContext(ConfigContext)
  if (context === null) throw new Error('useConfig must be used within ConfigProvider')
  return context
}
