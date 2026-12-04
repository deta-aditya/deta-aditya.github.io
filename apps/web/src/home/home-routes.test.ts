import { homeRoutes } from './home-routes'
import type { RouteObject } from 'react-router-dom'

const loadLazy = async (route: RouteObject | undefined) => {
  const lazy = route?.lazy
  if (typeof lazy !== 'function') throw new Error('The route is not lazy')
  return lazy()
}

describe('homeRoutes', () => {
  it('registers the root path and loads the hero lazily', async () => {
    expect(homeRoutes.map((route) => route.path)).toEqual(['/'])

    const loaded = await loadLazy(homeRoutes[0])

    expect(loaded && 'Component' in loaded && loaded.Component).toBeTruthy()
  })
})
