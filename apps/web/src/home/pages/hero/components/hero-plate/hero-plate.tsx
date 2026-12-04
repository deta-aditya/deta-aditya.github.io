import {
  getAspectRatio,
  getImageName,
  getSpecimenStage,
  getViewBox,
  hasFullstackPlacement,
  isPortraitOnly,
  lacksPortrait,
  lacksPortraitFullstack,
  toStyleVariables,
  type Specimen,
  type StageId,
} from '@deta-aditya/core'
import type { CSSProperties, PropsWithChildren } from 'react'
import { plateStyles } from './hero-plate-styles'

type HeroPlateProps = PropsWithChildren<{ specimens: readonly Specimen[] }>

type SpecimenViewProps = { specimen: Specimen }

// The stylesheet names the stage of each specimen with a short class.
const STAGE_CLASS: Readonly<Record<StageId, string>> = {
  frontend: 's--fe',
  backend: 's--be',
  aiNative: 's--ai',
  functional: 's--fn',
  architecture: 's--ar',
  fullstack: 's--all',
}

const IMAGE_FOLDER = `${import.meta.env.BASE_URL}img`

const classNamesOf = (specimen: Specimen): string =>
  [
    's',
    STAGE_CLASS[getSpecimenStage(specimen)],
    hasFullstackPlacement(specimen) && 'fs',
    isPortraitOnly(specimen) && 'p-only',
    lacksPortrait(specimen) && 'no-p',
    lacksPortraitFullstack(specimen) && 'nfs-p',
  ]
    .filter((name) => name !== false)
    .join(' ')

const styleOf = (specimen: Specimen): CSSProperties => {
  const style: Record<string, string> = { ...toStyleVariables(specimen), aspectRatio: getAspectRatio(specimen) }
  return style as CSSProperties
}

const SpecimenView = ({ specimen }: SpecimenViewProps) => (
  <svg className={classNamesOf(specimen)} viewBox={getViewBox(specimen)} style={styleOf(specimen)} aria-hidden="true">
    <image
      href={`${IMAGE_FOLDER}/${getImageName(specimen)}.webp`}
      x="0"
      y="0"
      width="100%"
      height="100%"
      preserveAspectRatio="none"
    />
  </svg>
)

/** The collage of specimens. The title comes in as children and sits on top. */
export const HeroPlate = ({ specimens, children }: HeroPlateProps) => (
  <div css={plateStyles}>
    {specimens.map((specimen, index) => (
      <SpecimenView key={`${getImageName(specimen)}-${index}`} specimen={specimen} />
    ))}
    {children}
  </div>
)
