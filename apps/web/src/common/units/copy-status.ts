// --- Unit ---

/** How the last attempt to copy the email address went. */
export type CopyStatus = 'idle' | 'copied' | 'failed'

// --- Private ---

const COPY_STATUS_LABEL: Readonly<Record<CopyStatus, string>> = {
  idle: 'Copy email',
  copied: 'Copied',
  failed: 'Copy email',
}

// --- Constructors ---

export const createIdleCopyStatus = (): CopyStatus => 'idle'

export const createCopiedStatus = (): CopyStatus => 'copied'

export const createFailedCopyStatus = (): CopyStatus => 'failed'

// --- Selectors ---

/** The text of the copy button. It says "Copied" only after a successful copy. */
export const getCopyStatusLabel = (status: CopyStatus): string => COPY_STATUS_LABEL[status]

/** True when the browser refused to copy, so the visitor has to copy by hand. */
export const hasCopyFailed = (status: CopyStatus): boolean => status === 'failed'
