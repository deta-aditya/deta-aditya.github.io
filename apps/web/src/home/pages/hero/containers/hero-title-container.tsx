import {
  createStageCatalog,
  findStageById,
  getStageCaption,
  getStageId,
  getStageTail,
  getStageWord,
  getStageWordFit,
  getTerminalStage,
} from '@deta-aditya/core'
import { HeroTitle } from '../components/hero-title'
import { useHeroState } from '../hero-store'
import { getTitleStageId } from '../units/hero-state'

const STAGES = createStageCatalog()
const FINAL_STAGE = getTerminalStage(STAGES)

export const HeroTitleContainer = () => {
  const stage = useHeroState((state) => findStageById(STAGES, getTitleStageId(state)).getOr(FINAL_STAGE))

  return (
    <HeroTitle
      accessibleTitle="Senior Fullstack Engineer"
      stageKey={getStageId(stage)}
      word={getStageWord(stage)}
      wordFit={getStageWordFit(stage)}
      tail={getStageTail(stage)}
      caption={getStageCaption(stage)}
    />
  )
}
