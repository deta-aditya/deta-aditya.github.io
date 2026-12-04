import { Result } from '@detaditya/gado'
import { render } from '@testing-library/react'
import type { ReactElement } from 'react'
import { CommonUseCaseProvider } from '../contexts/common-use-case-provider'
import { DisplayProvider } from '../contexts/display-provider'
import { SchedulerProvider } from '../contexts/scheduler-provider'
import { ContactPopoverStoreProvider } from '../store'
import { createContactPopoverState } from '../units/contact-popover-state'
import type { Display } from '../units/display'
import type { Scheduler } from '../units/scheduler'

type PageEnvironment = { display?: Display; scheduler?: Scheduler }

const STILL_DISPLAY: Display = {
  prefersReducedMotion: true,
  isSmallScreen: () => false,
  whenFontReady: async () => undefined,
  whenFontsReady: async () => undefined,
}
const IDLE_SCHEDULER: Scheduler = { after: () => () => {} }

/** Renders a page inside the app-level providers, with use cases built from plain functions. */
export const renderPage = (page: ReactElement, environment: PageEnvironment = {}) =>
  render(
    <SchedulerProvider scheduler={environment.scheduler ?? IDLE_SCHEDULER}>
      <DisplayProvider display={environment.display ?? STILL_DISPLAY}>
        <CommonUseCaseProvider useCases={{ copyEmailAddress: async () => Result.ok(undefined) }}>
          <ContactPopoverStoreProvider initialState={createContactPopoverState()}>{page}</ContactPopoverStoreProvider>
        </CommonUseCaseProvider>
      </DisplayProvider>
    </SchedulerProvider>,
  )
