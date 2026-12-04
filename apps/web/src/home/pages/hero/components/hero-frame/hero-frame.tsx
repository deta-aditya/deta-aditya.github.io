import { Global } from '@emotion/react'
import type { StageId } from '@deta-aditya/core'
import type { PropsWithChildren } from 'react'
import { accentProperty, frameStyles, pageStyles } from './hero-frame-styles'

type HeroFrameProps = PropsWithChildren<{
  stageId: StageId
  isLeaving: boolean
}>

/** The page: its `data-stage` drives every colour and every specimen, and `is-leaving` plays the title exit. */
export const HeroFrame = ({ stageId, isLeaving, children }: HeroFrameProps) => (
  <main css={pageStyles}>
    <Global styles={accentProperty} />
    <section css={frameStyles} className={isLeaving ? 'is-leaving' : undefined} data-stage={stageId}>
      {children}
    </section>
  </main>
)
