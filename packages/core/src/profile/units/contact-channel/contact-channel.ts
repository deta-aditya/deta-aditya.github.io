import { Option } from '@detaditya/gado'
import { Union, type InferUnion } from '@detaditya/yamin'
import { createEmail, type Email } from '../email'

// --- Unit ---

/** A way to reach the owner or see their work. */
export type ContactChannel = InferUnion<typeof CONTACT_CHANNEL>

export type ContactChannelKind = ContactChannel['kind']

// --- Private ---

const CONTACT_CHANNEL = Union((data) => ({
  email: data<{ readonly address: Email }>(),
  linkedIn: data<{ readonly url: string }>(),
  gitHub: data<{ readonly url: string }>(),
  youTube: data<{ readonly url: string }>(),
  curriculumVitae: data<{ readonly path: string; readonly downloadName: string }>(),
}))

const EMAIL_ADDRESS = 'muhammaddetaaditya@gmail.com'
const LINKEDIN_URL = 'https://www.linkedin.com/in/deta-aditya'
const GITHUB_URL = 'https://github.com/deta-aditya'
const YOUTUBE_URL = 'https://www.youtube.com/@codebedrock'
const CV_PATH = 'cv/Deta_Aditya_CV.pdf'
const CV_DOWNLOAD_NAME = 'Deta_Aditya_CV.pdf'

const CHANNEL_KINDS: readonly ContactChannelKind[] = ['email', 'linkedIn', 'gitHub', 'youTube', 'curriculumVitae']

const CHANNEL_LABEL: Readonly<Record<ContactChannelKind, string>> = {
  email: 'Email',
  linkedIn: 'LinkedIn',
  gitHub: 'GitHub',
  youTube: 'YouTube',
  curriculumVitae: 'Download CV (PDF)',
}

// --- Constructors ---

export const createContactChannels = (): readonly ContactChannel[] => [
  // The address above is fixed and valid, so failing here would be a bug in this file.
  CONTACT_CHANNEL.email({ address: createEmail(EMAIL_ADDRESS).getOrThrow() }),
  CONTACT_CHANNEL.linkedIn({ url: LINKEDIN_URL }),
  CONTACT_CHANNEL.gitHub({ url: GITHUB_URL }),
  CONTACT_CHANNEL.youTube({ url: YOUTUBE_URL }),
  CONTACT_CHANNEL.curriculumVitae({ path: CV_PATH, downloadName: CV_DOWNLOAD_NAME }),
]

/** Reads a channel kind from text, such as one written in a config file. Unknown text is none. */
export const parseContactChannelKind = (value: string): Option<ContactChannelKind> =>
  Option.fromNullable(CHANNEL_KINDS.find((kind) => kind === value))

// --- Selectors ---

export const getChannelLabel = (channel: ContactChannel): string => CHANNEL_LABEL[channel.kind]

/** Where the channel leads. An email channel leads to a `mailto:` link. */
export const getChannelHref = (channel: ContactChannel): string =>
  CONTACT_CHANNEL.match(channel, {
    email: ({ address }) => `mailto:${address}`,
    curriculumVitae: ({ path }) => path,
    linkedIn: ({ url }) => url,
    gitHub: ({ url }) => url,
    youTube: ({ url }) => url,
  })

export const getEmailAddress = (channel: ContactChannel): Option<Email> =>
  CONTACT_CHANNEL.match(channel, { email: ({ address }) => Option.some(address), _: () => Option.none() })

/** The file name offered when the channel is a download. */
export const getDownloadName = (channel: ContactChannel): Option<string> =>
  CONTACT_CHANNEL.match(channel, {
    curriculumVitae: ({ downloadName }) => Option.some(downloadName),
    _: () => Option.none(),
  })

/** The channels of the given kinds, in the order of the list. */
export const filterChannelsByKind = (
  channels: readonly ContactChannel[],
  kinds: readonly ContactChannelKind[],
): readonly ContactChannel[] => channels.filter((channel) => kinds.includes(channel.kind))

/** The address of the first email channel in the list. */
export const findEmailAddress = (channels: readonly ContactChannel[]): Option<Email> =>
  Option.fromNullable(channels.map((channel) => getEmailAddress(channel).getOrNull()).find((address) => address !== null))
