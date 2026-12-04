import {
  ACCENT_FILL_TOKEN,
  createStageCatalog,
  getStageAccent,
  getStageId,
  getStageLabel,
} from '@deta-aditya/core'
import { StageBand } from '../components/stage-band'
import { useHeroDispatcher, useHeroState } from '../hero-store'
import { HeroAction } from '../units/hero-action'
import { getStageId as getCurrentStageId, isStageNavEnabled } from '../units/hero-state'

const SEGMENTS = createStageCatalog().map((stage) => ({
  id: getStageId(stage),
  label: getStageLabel(stage),
  fill: `var(${ACCENT_FILL_TOKEN[getStageAccent(stage)]})`,
}))

export const StageBandContainer = () => {
  const currentId = useHeroState(getCurrentStageId)
  const isNavigable = useHeroState(isStageNavEnabled)
  const dispatch = useHeroDispatcher()

  return (
    <StageBand
      segments={SEGMENTS}
      currentId={currentId}
      isNavigable={isNavigable}
      onChoose={(stageId) => dispatch(HeroAction.stageChosen({ stageId }))}
    />
  )
}
