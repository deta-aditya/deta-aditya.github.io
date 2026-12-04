import type { CSSProperties, PropsWithChildren, ReactNode } from 'react'
import { appStyles } from './page-layout-styles'

type PageLayoutProps = PropsWithChildren<{
  header: ReactNode
  /** A CSS colour such as `var(--fn)`. It becomes `--a`, which tints the navbar underline. */
  accent?: string
}>

const accentStyle = (accent: string | undefined): CSSProperties | undefined => {
  if (accent === undefined) return undefined
  const variables: Record<string, string> = { '--a': accent }
  return variables as CSSProperties
}

/** The shared frame: the navbar on top, the page body filling the rest of the screen. */
export const PageLayout = ({ header, accent, children }: PageLayoutProps) => (
  <div css={appStyles} style={accentStyle(accent)}>
    {header}
    {children}
  </div>
)
