import { createCopyEmailAddress, type CopyEmailAddress } from '@deta-aditya/core'
import type { CommonContracts } from './common-contracts'

// --- Unit ---

export type CommonUseCases = {
  readonly copyEmailAddress: CopyEmailAddress
}

// --- Constructors ---

export const createCommonUseCases = (contracts: CommonContracts): CommonUseCases => ({
  copyEmailAddress: createCopyEmailAddress({ copyText: contracts.copyText }),
})
