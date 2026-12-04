import { experienceRoutes } from './experience-routes'
import type { RouteObject } from 'react-router-dom'

const loadLazy = async (route: RouteObject | undefined) => {
  const lazy = route?.lazy
  if (typeof lazy !== 'function') throw new Error('The route is not lazy')
  return lazy()
}

describe('experienceRoutes', () => {
  it('registers the list and the deep link', () => {
    expect(experienceRoutes.map((route) => route.path)).toEqual(['/experience', '/experience/:n'])
  })

  it('loads the page lazily', async () => {
    const loaded = await loadLazy(experienceRoutes[0])

    expect(loaded && 'Component' in loaded && loaded.Component).toBeTruthy()
  })
})
