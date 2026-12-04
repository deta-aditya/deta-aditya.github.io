import { createContext, useContext, type PropsWithChildren } from 'react'
import type { CommonUseCases } from '../common-use-cases'

const CommonUseCaseContext = createContext<CommonUseCases | null>(null)

type CommonUseCaseProviderProps = PropsWithChildren<{ useCases: CommonUseCases }>

export const CommonUseCaseProvider = ({ useCases, children }: CommonUseCaseProviderProps) => (
  <CommonUseCaseContext.Provider value={useCases}>{children}</CommonUseCaseContext.Provider>
)

export const useCommonUseCases = (): CommonUseCases => {
  const context = useContext(CommonUseCaseContext)
  if (context === null) throw new Error('useCommonUseCases must be used within CommonUseCaseProvider')
  return context
}
