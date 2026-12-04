import { createIntroTimeline, createStageCatalog, getIntroFinishAt, getIntroSteps } from '@deta-aditya/core'
import { useEffect, useRef } from 'react'
import { useDisplay } from '../../../../common/contexts/display-provider'
import { useScheduler } from '../../../../common/contexts/scheduler-provider'
import { useHeroCommandListener, useHeroDispatcher } from '../hero-store'
import { HeroAction } from '../units/hero-action'
import { HeroCommand } from '../units/hero-command'

// Same value as `--gate` in the hero styles: the old title leaves before the new one is swapped in.
const TITLE_SWAP_DELAY_MS = 500
const TITLE_FONT = '700 1em Cinzel'
const TITLE_FONT_TIMEOUT_MS = 1500

const INTRO = createIntroTimeline(createStageCatalog())

/** Connects the hero commands to the clock, and starts the intro once the title font is ready. */
export const useHeroEffect = (): void => {
  const scheduler = useScheduler()
  const display = useDisplay()
  const dispatch = useHeroDispatcher()
  const pending = useRef<Array<() => void>>([])

  const track = (cancel: () => void): void => {
    pending.current.push(cancel)
  }

  useHeroCommandListener((command) =>
    HeroCommand.match(command, {
      playIntro: () => {
        getIntroSteps(INTRO).forEach(({ at, stageId }) =>
          track(scheduler.after(at, () => dispatch(HeroAction.stageEntered({ stageId })))),
        )
        track(scheduler.after(getIntroFinishAt(INTRO), () => dispatch(HeroAction.introFinished())))
      },
      scheduleTitleSwap: ({ stageId }) =>
        track(scheduler.after(TITLE_SWAP_DELAY_MS, () => dispatch(HeroAction.titleSwapped({ stageId })))),
      cancelSchedule: () => {
        pending.current.forEach((cancel) => cancel())
        pending.current = []
      },
    }),
  )

  useEffect(() => {
    if (display.prefersReducedMotion) return
    let isCancelled = false
    void display.whenFontReady(TITLE_FONT, TITLE_FONT_TIMEOUT_MS).then(() => {
      if (!isCancelled) dispatch(HeroAction.introStarted())
    })
    return () => {
      isCancelled = true
    }
  }, [display, dispatch])
}
