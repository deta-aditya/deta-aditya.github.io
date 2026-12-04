import type { RouteObject } from 'react-router-dom'

const lazyPage: Pick<RouteObject, 'lazy'> = {
  lazy: async () => ({ Component: (await import('./pages/experience')).default }),
}

// `#/experience` shows the newest role, `#/experience/<n>` deep links to role n.
export const experienceRoutes: RouteObject[] = [
  { path: '/experience', ...lazyPage },
  { path: '/experience/:n', ...lazyPage },
]
