import {
  createCopiedStatus,
  createFailedCopyStatus,
  createIdleCopyStatus,
  getCopyStatusLabel,
  hasCopyFailed,
} from './copy-status'

describe('CopyStatus', () => {
  it('labels the button "Copied" only after a successful copy', () => {
    expect(getCopyStatusLabel(createIdleCopyStatus())).toBe('Copy email')
    expect(getCopyStatusLabel(createCopiedStatus())).toBe('Copied')
    expect(getCopyStatusLabel(createFailedCopyStatus())).toBe('Copy email')
  })

  it('knows when the copy failed', () => {
    expect(hasCopyFailed(createFailedCopyStatus())).toBe(true)
    expect(hasCopyFailed(createIdleCopyStatus())).toBe(false)
    expect(hasCopyFailed(createCopiedStatus())).toBe(false)
  })
})
