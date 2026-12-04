import { Option, Result } from '@detaditya/gado'
import { parseContactChannelKind, type ContactChannelKind } from '@deta-aditya/core'

// --- Unit ---

/**
 * Settings the site reads once at startup. They are visible to every visitor, so never put a
 * secret here.
 */
export type Config = {
  /** Shown in the contact card, for example "Jakarta, Indonesia". */
  readonly contactLocation: string
  /** The channels the contact card shows as links, in this order. */
  readonly contactLinkKinds: readonly ContactChannelKind[]
}

export type ConfigError = { readonly kind: 'invalidConfig'; readonly key: string }

// --- Private ---

const LOCATION_KEY = 'VITE_CONTACT_LOCATION'
const LINK_KINDS_KEY = 'VITE_CONTACT_LINK_KINDS'

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null

const readText = (source: unknown, key: string): Option<string> => {
  const value = isRecord(source) ? source[key] : undefined
  return typeof value === 'string' ? Option.some(value) : Option.none()
}

const parseLocation = (text: string): Option<string> => (text.trim() === '' ? Option.none() : Option.some(text.trim()))

const parseLinkKinds = (text: string): Option<readonly ContactChannelKind[]> =>
  Option.collectArray(
    text
      .split(',')
      .map((part) => part.trim())
      .filter((part) => part !== '')
      .map(parseContactChannelKind),
  )

const requireValue = <T>(value: Option<T>, key: string): Result<T, ConfigError> =>
  value.match({
    some: (found) => Result.ok(found),
    none: () => Result.err({ kind: 'invalidConfig', key }),
  })

// --- Constructors ---

/** Reads the config from `import.meta.env`, or any object with the same keys. */
export const parseConfig = (source: unknown): Result<Config, ConfigError> =>
  requireValue(readText(source, LOCATION_KEY).flatMap(parseLocation), LOCATION_KEY).flatMap((contactLocation) =>
    requireValue(readText(source, LINK_KINDS_KEY).flatMap(parseLinkKinds), LINK_KINDS_KEY).map((contactLinkKinds) => ({
      contactLocation,
      contactLinkKinds,
    })),
  )

// --- Selectors ---

export const getContactLocation = (config: Config): string => config.contactLocation

export const getContactLinkKinds = (config: Config): readonly ContactChannelKind[] => config.contactLinkKinds

export const getConfigErrorKey = (error: ConfigError): string => error.key
