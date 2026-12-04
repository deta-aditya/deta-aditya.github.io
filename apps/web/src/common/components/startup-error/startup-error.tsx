import { startupErrorStyles } from './startup-error-styles'

type StartupErrorProps = {
  /** The setting that could not be read, for example `VITE_CONTACT_LOCATION`. */
  settingKey: string
}

/** Shown instead of the site when the config is invalid, so nothing runs half broken. */
export const StartupError = ({ settingKey }: StartupErrorProps) => (
  <main css={startupErrorStyles} role="alert">
    <h1>The site could not start</h1>
    <p>
      The setting <code>{settingKey}</code> is missing or invalid.
    </p>
  </main>
)
