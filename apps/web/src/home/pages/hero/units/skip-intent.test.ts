import { Option } from '@detaditya/gado'
import { SkipInput } from './skip-input'
import { parseSkipIntent } from './skip-intent'

describe(parseSkipIntent, () => {
  it.each(['ArrowDown', 'PageDown', 'End', ' ', 'Enter', 'Escape'])('skips on the %o key', (key) => {
    expect(parseSkipIntent(SkipInput.keyPressed({ key }))).toEqual(Option.some({ source: 'key' }))
  })

  it.each(['ArrowUp', 'a', 'Tab', 'Home'])('does not skip on the %o key', (key) => {
    expect(parseSkipIntent(SkipInput.keyPressed({ key }))).toEqual(Option.none())
  })

  it('skips when scrolling down', () => {
    expect(parseSkipIntent(SkipInput.wheeled({ deltaY: 1 }))).toEqual(Option.some({ source: 'wheel' }))
  })

  it.each([0, -1, -120])('does not skip when scrolling by %d', (deltaY) => {
    expect(parseSkipIntent(SkipInput.wheeled({ deltaY }))).toEqual(Option.none())
  })

  it('skips on a swipe up of more than 24 pixels', () => {
    expect(parseSkipIntent(SkipInput.swiped({ startY: 300, currentY: 275 }))).toEqual(Option.some({ source: 'swipe' }))
  })

  it.each([
    ['exactly 24 pixels', 300, 276],
    ['a short swipe', 300, 290],
    ['a swipe down', 300, 400],
  ])('does not skip on %s', (_, startY, currentY) => {
    expect(parseSkipIntent(SkipInput.swiped({ startY, currentY }))).toEqual(Option.none())
  })
})
