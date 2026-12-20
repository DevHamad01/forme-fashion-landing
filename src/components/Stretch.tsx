import { useLayoutEffect, useRef, type ReactNode } from 'react'

type StretchProps = {
  children: ReactNode
  /** Box that sets the target width (and position). */
  className?: string
  /** Typography for the word: font, size (sets the letter height), colour. */
  textClassName?: string
}

/**
 * Giant display words in the design are set to an exact width and height.
 * The font size fixes the height; this component then stretches the word
 * horizontally so it fills its box exactly, at any screen size.
 */
export function Stretch({ children, className = '', textClassName = '' }: StretchProps) {
  const box = useRef<HTMLDivElement>(null)
  const word = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const fit = () => {
      if (!box.current || !word.current) return
      const natural = word.current.offsetWidth
      if (natural) word.current.style.setProperty('--sx', String(box.current.clientWidth / natural))
    }
    fit()
    const ro = new ResizeObserver(fit)
    if (box.current) ro.observe(box.current)
    document.fonts?.ready.then(fit)
    return () => ro.disconnect()
  }, [])

  return (
    <div ref={box} className={`flex ${className}`}>
      <span
        ref={word}
        className={`inline-block origin-left whitespace-nowrap [transform:scaleX(var(--sx,1))] ${textClassName}`}
      >
        {children}
      </span>
    </div>
  )
}
