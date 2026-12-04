import { createStore } from '../../../common/store'
import { experienceReducer } from './units/experience-state'

const {
  StoreProvider: ExperienceStoreProvider,
  useStoreState: useExperienceState,
  useStoreDispatcher: useExperienceDispatcher,
  useCommandListener: useExperienceCommandListener,
} = createStore(experienceReducer)

export {
  ExperienceStoreProvider,
  useExperienceState,
  useExperienceDispatcher,
  useExperienceCommandListener,
}
