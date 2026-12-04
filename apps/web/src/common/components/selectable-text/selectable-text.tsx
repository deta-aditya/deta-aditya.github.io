import { useEffect, useRef } from 'react'

type SelectableTextProps = {
  text: string
  /** When it becomes true, the text is selected so the visitor can copy it by hand. */
  shouldSelect: boolean
  className?: string
}

/**
 * A line of text that can select itself. The selection belongs to the browser, so this is the one
 * place that reaches for a ref and an effect.
 */
export const SelectableText = ({ text, shouldSelect, className }: SelectableTextProps) => {
  const element = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (!shouldSelect || element.current === null) return
    window.getSelection()?.selectAllChildren(element.current)
  }, [shouldSelect])

  return (
    <p className={className} ref={element}>
      {text}
    </p>
  )
}
