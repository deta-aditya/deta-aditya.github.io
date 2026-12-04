import { createStore } from '../../../common/store'
import { heroReducer } from './units/hero-state'

const {
  StoreProvider: HeroStoreProvider,
  useStoreState: useHeroState,
  useStoreDispatcher: useHeroDispatcher,
  useCommandListener: useHeroCommandListener,
} = createStore(heroReducer)

export { HeroStoreProvider, useHeroState, useHeroDispatcher, useHeroCommandListener }
