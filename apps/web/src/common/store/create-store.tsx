import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type PropsWithChildren,
} from 'react'

// --- Types ---

/** Turns an action into the next state, plus the jobs (commands) the outside world must do. */
export type Reducer<S, A, C> = (state: S, action: A) => readonly [S, readonly C[]]

type CommandHandler<C> = (command: C) => void | Promise<void>

type StoreInstance<S, A, C> = {
  readonly getState: () => S
  readonly dispatch: (action: A) => void
  readonly subscribe: (onChange: () => void) => () => void
  readonly listen: (handler: CommandHandler<C>) => () => void
}

type StoreProviderProps<S> = PropsWithChildren<{ initialState: S }>

// --- Private ---

const createStoreInstance = <S, A, C>(
  reducer: Reducer<S, A, C>,
  initialState: S,
): StoreInstance<S, A, C> => {
  // The store is the imperative edge of the page: it owns the one mutable cell.
  let state = initialState
  const subscribers = new Set<() => void>()
  const handlers = new Set<CommandHandler<C>>()

  const dispatch = (action: A): void => {
    const [next, commands] = reducer(state, action)
    state = next
    subscribers.forEach((onChange) => onChange())
    commands.forEach((command) => handlers.forEach((handler) => void handler(command)))
  }

  return {
    getState: () => state,
    dispatch,
    subscribe: (onChange) => {
      subscribers.add(onChange)
      return () => subscribers.delete(onChange)
    },
    listen: (handler) => {
      handlers.add(handler)
      return () => handlers.delete(handler)
    },
  }
}

// --- Constructors ---

/**
 * Makes a store for a reducer. Selectors passed to `useStoreState` must return a stable value
 * (a primitive, or a part of the state), not a freshly built object.
 */
export const createStore = <S, A, C>(reducer: Reducer<S, A, C>) => {
  const StoreContext = createContext<StoreInstance<S, A, C> | null>(null)

  const useInstance = (): StoreInstance<S, A, C> => {
    const instance = useContext(StoreContext)
    if (instance === null) throw new Error('The store hooks must be used within StoreProvider')
    return instance
  }

  const StoreProvider = ({ initialState, children }: StoreProviderProps<S>) => {
    const [instance] = useState(() => createStoreInstance(reducer, initialState))
    return <StoreContext.Provider value={instance}>{children}</StoreContext.Provider>
  }

  const useStoreState = <R,>(selector: (state: S) => R): R => {
    const { getState, subscribe } = useInstance()
    return useSyncExternalStore(subscribe, () => selector(getState()))
  }

  const useStoreDispatcher = (): ((action: A) => void) => useInstance().dispatch

  const useCommandListener = (handler: CommandHandler<C>): void => {
    const { listen } = useInstance()
    // Always call the latest handler without re-subscribing on every render.
    const latest = useRef(handler)
    useEffect(() => {
      latest.current = handler
    })
    useEffect(() => listen((command) => latest.current(command)), [listen])
  }

  return { StoreProvider, useStoreState, useStoreDispatcher, useCommandListener }
}
