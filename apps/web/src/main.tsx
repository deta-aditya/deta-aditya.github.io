import { Global } from '@emotion/react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createHashRouter, RouterProvider, type RouteObject } from 'react-router-dom'
import { StartupError } from './common/components/startup-error'
import { createCommonContracts } from './common/common-contracts'
import { createCommonUseCases } from './common/common-use-cases'
import { ConfigProvider } from './common/contexts/config-provider'
import { CommonUseCaseProvider } from './common/contexts/common-use-case-provider'
import { DisplayProvider } from './common/contexts/display-provider'
import { SchedulerProvider } from './common/contexts/scheduler-provider'
import { ContactPopoverStoreProvider } from './common/store'
import { baseStyles } from './common/styles/base-styles'
import { tokens } from './common/styles/tokens'
import { getConfigErrorKey, parseConfig, type Config } from './common/units/config'
import { createContactPopoverState } from './common/units/contact-popover-state'
import { createDisplay } from './common/units/display'
import { createScheduler } from './common/units/scheduler'
import { experienceRoutes } from './experience/experience-routes'
import { homeRoutes } from './home/home-routes'

// Errors outside rendering never reach a page error boundary, so report them here.
window.addEventListener('error', (event) => console.error('Uncaught error', event.error))
window.addEventListener('unhandledrejection', (event) => console.error('Unhandled rejection', event.reason))

// Configuration is read once, here. Nothing else reads import.meta.env.
const config = parseConfig(import.meta.env)

// Infrastructure, contracts and use cases are built once, outside React.
const scheduler = createScheduler()
const display = createDisplay()
const commonContracts = createCommonContracts({ clipboard: navigator.clipboard })
const commonUseCases = createCommonUseCases(commonContracts)

const routes: RouteObject[] = [...homeRoutes, ...experienceRoutes]
const router = createHashRouter(routes)

const rootElement = document.getElementById('root')
if (rootElement === null) throw new Error('index.html has no #root element')

const renderApp = (settings: Config) => (
  <StrictMode>
    <Global styles={[tokens, baseStyles]} />
    <ConfigProvider config={settings}>
      <SchedulerProvider scheduler={scheduler}>
        <DisplayProvider display={display}>
          <CommonUseCaseProvider useCases={commonUseCases}>
            <ContactPopoverStoreProvider initialState={createContactPopoverState()}>
              <RouterProvider router={router} />
            </ContactPopoverStoreProvider>
          </CommonUseCaseProvider>
        </DisplayProvider>
      </SchedulerProvider>
    </ConfigProvider>
  </StrictMode>
)

// An invalid config stops the site here, with a message, instead of running half broken.
createRoot(rootElement).render(
  config.match({
    ok: renderApp,
    err: (error) => (
      <StrictMode>
        <Global styles={[tokens, baseStyles]} />
        <StartupError settingKey={getConfigErrorKey(error)} />
      </StrictMode>
    ),
  }),
)
