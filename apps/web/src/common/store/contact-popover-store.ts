import { contactPopoverReducer } from '../units/contact-popover-state'
import { createStore } from './create-store'

// One popover for the whole app, so the open state survives page changes.
const {
  StoreProvider: ContactPopoverStoreProvider,
  useStoreState: useContactPopoverState,
  useStoreDispatcher: useContactPopoverDispatcher,
  useCommandListener: useContactPopoverCommandListener,
} = createStore(contactPopoverReducer)

export {
  ContactPopoverStoreProvider,
  useContactPopoverState,
  useContactPopoverDispatcher,
  useContactPopoverCommandListener,
}
