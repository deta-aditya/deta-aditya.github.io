import { Option } from '@detaditya/gado'
import { describe, expect, it } from 'vitest'
import { createEmail } from '../email'
import {
  createContactChannels,
  getChannelHref,
  getChannelLabel,
  getDownloadName,
  filterChannelsByKind,
  findEmailAddress,
  getEmailAddress,
  parseContactChannelKind,
  type ContactChannel,
} from './contact-channel'

const makeChannel = (kind: ContactChannel['kind']): ContactChannel =>
  Option.fromNullable(createContactChannels().find((channel) => channel.kind === kind)).getOrThrow()

const EMAIL = makeChannel('email')
const LINKEDIN = makeChannel('linkedIn')
const GITHUB = makeChannel('gitHub')
const YOUTUBE = makeChannel('youTube')
const CV = makeChannel('curriculumVitae')

describe('ContactChannel', () => {
  describe('createContactChannels', () => {
    it('lists the email, LinkedIn, GitHub, YouTube and the CV', () => {
      const channels = createContactChannels()

      expect(channels.map(getChannelLabel)).toEqual(['Email', 'LinkedIn', 'GitHub', 'YouTube', 'Download CV (PDF)'])
    })

    it('uses the owner links', () => {
      const channels = createContactChannels()

      expect(channels.map(getChannelHref)).toEqual([
        'mailto:muhammaddetaaditya@gmail.com',
        'https://www.linkedin.com/in/deta-aditya',
        'https://github.com/deta-aditya',
        'https://www.youtube.com/@codebedrock',
        'cv/Deta_Aditya_CV.pdf',
      ])
    })

    it('writes the copy without em dashes', () => {
      const channels = createContactChannels()

      expect(JSON.stringify(channels)).not.toContain('—')
    })
  })

  describe('getChannelLabel', () => {
    it.each([
      [EMAIL, 'Email'],
      [LINKEDIN, 'LinkedIn'],
      [GITHUB, 'GitHub'],
      [YOUTUBE, 'YouTube'],
      [CV, 'Download CV (PDF)'],
    ])('labels %o as %s', (channel, label) => {
      expect(getChannelLabel(channel)).toBe(label)
    })
  })

  describe('getChannelHref', () => {
    it('makes a mailto link for the email', () => {
      expect(getChannelHref(EMAIL)).toBe('mailto:muhammaddetaaditya@gmail.com')
    })

    it('returns the url of a web channel', () => {
      expect(getChannelHref(GITHUB)).toBe('https://github.com/deta-aditya')
    })

    it('returns the path of the CV', () => {
      expect(getChannelHref(CV)).toBe('cv/Deta_Aditya_CV.pdf')
    })
  })

  describe('getEmailAddress', () => {
    it('returns the address of the email channel', () => {
      expect(getEmailAddress(EMAIL)).toEqual(Option.some(createEmail('muhammaddetaaditya@gmail.com').getOrThrow()))
    })

    it('returns none for any other channel', () => {
      expect(getEmailAddress(LINKEDIN)).toEqual(Option.none())
    })
  })

  describe('getDownloadName', () => {
    it('returns the file name of the CV', () => {
      expect(getDownloadName(CV)).toEqual(Option.some('Deta_Aditya_CV.pdf'))
    })

    it('returns none for a channel that is not a download', () => {
      expect(getDownloadName(EMAIL)).toEqual(Option.none())
    })
  })

  describe('parseContactChannelKind', () => {
    it('reads every known kind', () => {
      expect(parseContactChannelKind('linkedIn')).toEqual(Option.some('linkedIn'))
      expect(parseContactChannelKind('curriculumVitae')).toEqual(Option.some('curriculumVitae'))
    })

    it('is none for text that is not a kind', () => {
      expect(parseContactChannelKind('fax')).toEqual(Option.none())
      expect(parseContactChannelKind('')).toEqual(Option.none())
    })
  })

  describe('filterChannelsByKind', () => {
    it('keeps the channels of the given kinds, in list order', () => {
      const kept = filterChannelsByKind(createContactChannels(), ['gitHub', 'linkedIn'])

      expect(kept).toEqual([LINKEDIN, GITHUB])
    })

    it('is empty when no kind is given', () => {
      expect(filterChannelsByKind(createContactChannels(), [])).toEqual([])
    })
  })

  describe('findEmailAddress', () => {
    it('is the address of the email channel', () => {
      expect(findEmailAddress(createContactChannels()).getOrNull()).toBe('muhammaddetaaditya@gmail.com')
    })

    it('is none when the list has no email channel', () => {
      expect(findEmailAddress([LINKEDIN, CV])).toEqual(Option.none())
    })
  })
})
