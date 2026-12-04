import { useCallback, useEffect, useLayoutEffect, useRef, type RefObject } from 'react'
import { useDisplay } from '../../../../common/contexts/display-provider'
import { useExperienceDispatcher, useExperienceState } from '../experience-store'
import { ExperienceAction } from '../units/experience-action'
import { getDensityClassNames, pickDetailDensity, type DetailDensity } from '../units/detail-density'
import { getShownIndex } from '../units/experience-state'

const ALL_DENSITY_CLASS_NAMES = getDensityClassNames('tight')

// Measuring needs the real box, so the classes are set by hand while trying. The one left on is the
// result, and it matches what the next render writes from the state.
const applyDensity = (element: HTMLElement, density: DetailDensity): void => {
  element.classList.remove(...ALL_DENSITY_CLASS_NAMES)
  element.classList.add(...getDensityClassNames(density))
}

const fitsAt = (element: HTMLElement, density: DetailDensity): boolean => {
  applyDensity(element, density)
  return element.scrollHeight <= element.clientHeight
}

/**
 * Makes the role detail fit one screen on desktop: it tries each density and keeps the loosest one
 * that does not overflow. It measures when a role is shown, on resize and when the fonts load,
 * and scrolls the detail back to its top for each new role. Phones and short windows skip the fit.
 */
export const useDetailDensity = (): RefObject<HTMLDivElement | null> => {
  const display = useDisplay()
  const dispatch = useExperienceDispatcher()
  const shownIndex = useExperienceState(getShownIndex)
  const detail = useRef<HTMLDivElement>(null)

  const measure = useCallback(() => {
    const element = detail.current
    if (element === null) return
    const density: DetailDensity = display.isSmallScreen()
      ? 'normal'
      : pickDetailDensity((candidate) => fitsAt(element, candidate))
    applyDensity(element, density)
    dispatch(ExperienceAction.densityMeasured({ density }))
  }, [display, dispatch])

  useLayoutEffect(() => {
    measure()
    if (detail.current !== null) detail.current.scrollTop = 0
  }, [measure, shownIndex])

  useEffect(() => {
    window.addEventListener('resize', measure)
    void display.whenFontsReady().then(measure)
    return () => window.removeEventListener('resize', measure)
  }, [display, measure])

  return detail
}
