import { render } from '@testing-library/react'
import { useConfig } from './config-provider'
import { useCommonUseCases } from './common-use-case-provider'
import { useScheduler } from './scheduler-provider'

const Probe = ({ hook }: { hook: () => unknown }) => {
  hook()
  return null
}

describe('the context hooks', () => {
  it.each([
    ['useScheduler', useScheduler, 'useScheduler must be used within SchedulerProvider'],
    ['useConfig', useConfig, 'useConfig must be used within ConfigProvider'],
    ['useCommonUseCases', useCommonUseCases, 'useCommonUseCases must be used within CommonUseCaseProvider'],
  ])('%s fails loudly outside its provider', (_, hook, message) => {
    const quiet = vi.spyOn(console, 'error').mockImplementation(() => {})

    expect(() => render(<Probe hook={hook} />)).toThrow(message)

    quiet.mockRestore()
  })
})
