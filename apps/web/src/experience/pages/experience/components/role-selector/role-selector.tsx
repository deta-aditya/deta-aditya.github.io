import { getChannelHref, getDownloadName, type ContactChannel, type RoleIndex } from '@deta-aditya/core'
import { RoleButton, type RoleItem } from '../role-button'
import { sideStyles } from './role-selector-styles'

type RoleSelectorProps = {
  roles: readonly RoleItem[]
  channels: readonly ContactChannel[]
  onSelect: (index: RoleIndex) => void
}

/** The page title, the CV download and the list of roles. */
export const RoleSelector = ({ roles, channels, onSelect }: RoleSelectorProps) => (
  <aside css={sideStyles} aria-label="Roles">
    <div>
      <h1>Experience</h1>
      <p className="eyebrow">July 2019 to now</p>
      {channels
        .filter((channel) => channel.kind === 'curriculumVitae')
        .map((channel) => (
          <a
            key={channel.kind}
            className="cvlink"
            href={getChannelHref(channel)}
            download={getDownloadName(channel).getOrUndefined()}
          >
            Download full CV <span aria-hidden="true">&darr;</span>
          </a>
        ))}
    </div>
    <ul className="roles">
      {roles.map((role) => (
        <li key={role.index}>
          <RoleButton role={role} onSelect={onSelect} />
        </li>
      ))}
    </ul>
  </aside>
)
