import { ExperienceFrameContainer } from './containers'
import { useArrowNavigation } from './hooks/use-arrow-navigation'
import { useExperienceEffect } from './hooks/use-experience-effect'

/** The Experience page: wires the URL, the swap fade and the arrow keys to the layout. */
export const ExperienceView = () => {
  useExperienceEffect()
  useArrowNavigation()

  return <ExperienceFrameContainer />
}
