import { replayStyles } from './replay-button-styles'

type ReplayButtonProps = {
  isVisible: boolean
  onReplay: () => void
}

export const ReplayButton = ({ isVisible, onReplay }: ReplayButtonProps) => (
  <button css={replayStyles} type="button" hidden={!isVisible} onClick={onReplay}>
    Replay intro
  </button>
)
