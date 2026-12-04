import type { ReactNode } from 'react'
import { gutterStyles } from '../../../../../common/styles/gutter-styles'
import { layoutStyles } from './experience-layout-styles'

type ExperienceLayoutProps = {
  side: ReactNode
  detail: ReactNode
}

/** The role list on the left and the selected role on the right. */
export const ExperienceLayout = ({ side, detail }: ExperienceLayoutProps) => (
  <main css={[layoutStyles, gutterStyles]} id="experience">
    {side}
    {detail}
  </main>
)
