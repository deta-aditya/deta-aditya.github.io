import { act, render, screen } from '@testing-library/react'
import { createStore, type Reducer } from './create-store'

type Counter = { readonly count: number }
type Action = { readonly kind: 'added' } | { readonly kind: 'logged' }
type Command = { readonly kind: 'log'; readonly count: number }

const reducer: Reducer<Counter, Action, Command> = (state, action) =>
  action.kind === 'added'
    ? [{ count: state.count + 1 }, []]
    : [state, [{ kind: 'log', count: state.count }]]

const { StoreProvider, useStoreState, useStoreDispatcher, useCommandListener } = createStore(reducer)

type ViewProps = { onCommand: (command: Command) => void }

const View = ({ onCommand }: ViewProps) => {
  const count = useStoreState((state) => state.count)
  const dispatch = useStoreDispatcher()
  useCommandListener(onCommand)

  return (
    <>
      <p>count {count}</p>
      <button onClick={() => dispatch({ kind: 'added' })}>add</button>
      <button onClick={() => dispatch({ kind: 'logged' })}>log</button>
    </>
  )
}

const renderView = (onCommand: (command: Command) => void) =>
  render(
    <StoreProvider initialState={{ count: 0 }}>
      <View onCommand={onCommand} />
    </StoreProvider>,
  )

describe(createStore, () => {
  it('shows the initial state', () => {
    renderView(() => {})

    expect(screen.getByText('count 0')).toBeInTheDocument()
  })

  it('shows the new state after an action', () => {
    renderView(() => {})

    act(() => screen.getByText('add').click())

    expect(screen.getByText('count 1')).toBeInTheDocument()
  })

  it('hands the commands of the reducer to the listener', () => {
    const received: Command[] = []
    renderView((command) => void received.push(command))

    act(() => screen.getByText('add').click())
    act(() => screen.getByText('log').click())

    expect(received).toEqual([{ kind: 'log', count: 1 }])
  })

  it('fails loudly when used outside its provider', () => {
    const quiet = vi.spyOn(console, 'error').mockImplementation(() => {})

    expect(() => render(<View onCommand={() => {}} />)).toThrow('must be used within StoreProvider')

    quiet.mockRestore()
  })
})
