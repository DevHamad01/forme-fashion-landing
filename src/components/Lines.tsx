import type { ElementType } from 'react'

type LinesProps = {
  lines: string[]
  as?: ElementType
  className?: string
  lineClassName?: string
  /** Set to false when the parent section drives the animation itself. */
  reveal?: boolean
}

/**
 * Renders text as explicit lines, each inside an overflow mask, so a line can
 * slide up into view. Line breaks follow the design exactly.
 */
export function Lines({ lines, as: Tag = 'h2', className = '', lineClassName = '', reveal = true }: LinesProps) {
  return (
    <Tag className={className} data-reveal={reveal ? 'lines' : undefined} aria-label={lines.join(' ')}>
      {lines.map((line, i) => (
        <span key={i} className="line-mask" aria-hidden="true">
          <span data-line className={lineClassName}>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  )
}
