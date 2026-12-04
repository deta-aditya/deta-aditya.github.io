import { useEffect } from 'react'
import { useHeroDispatcher } from '../hero-store'
import { HeroAction } from '../units/hero-action'
import { SkipInput } from '../units/skip-input'
import { parseSkipIntent } from '../units/skip-intent'

/** Turns scrolling, keys and swipes on the window into skip requests. The reducer ignores them after the intro. */
export const useSkipListeners = (): void => {
  const dispatch = useHeroDispatcher()

  useEffect(() => {
    let touchStartY: number | null = null

    const skipOn = (input: SkipInput): void =>
      parseSkipIntent(input).match({ some: () => dispatch(HeroAction.skipRequested()), none: () => undefined })

    const handleWheel = (event: WheelEvent) => skipOn(SkipInput.wheeled({ deltaY: event.deltaY }))
    const handleKeyDown = (event: KeyboardEvent) => skipOn(SkipInput.keyPressed({ key: event.key }))
    const handleTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0]?.clientY ?? null
    }
    const handleTouchMove = (event: TouchEvent) => {
      const currentY = event.touches[0]?.clientY
      if (touchStartY === null || currentY === undefined) return
      const startY = touchStartY
      const swipe = SkipInput.swiped({ startY, currentY })
      parseSkipIntent(swipe).match({
        some: () => {
          touchStartY = null
          dispatch(HeroAction.skipRequested())
        },
        none: () => undefined,
      })
    }

    const options = { passive: true }
    window.addEventListener('wheel', handleWheel, options)
    window.addEventListener('keydown', handleKeyDown, options)
    window.addEventListener('touchstart', handleTouchStart, options)
    window.addEventListener('touchmove', handleTouchMove, options)
    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchmove', handleTouchMove)
    }
  }, [dispatch])
}
