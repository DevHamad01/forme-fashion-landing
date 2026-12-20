import type { ReactNode } from 'react'
import { ArrowRight, ArrowUpRight } from './Icons'

type PillButtonProps = {
  children: ReactNode
  href?: string
  /** `light` = white outline on dark backgrounds, `dark` = black outline on cream. */
  tone?: 'light' | 'dark'
  size?: 'sm' | 'md'
  icon?: 'up-right' | 'right' | 'none'
  uppercase?: boolean
  className?: string
  onClick?: () => void
}

/**
 * Outlined pill used all over the design ("Explore Collection ↗", "VIEW THE LOOKBOOK ↗"...).
 * On hover the pill fills from the bottom and the arrow turns.
 */
export function PillButton({
  children,
  href = '#',
  tone = 'dark',
  size = 'md',
  icon = 'up-right',
  uppercase = true,
  className = '',
  onClick,
}: PillButtonProps) {
  const toneCls =
    tone === 'light'
      ? 'border-white/90 text-white before:bg-white hover:text-ink'
      : 'border-ink text-ink before:bg-ink hover:text-cream'
  const sizeCls = size === 'sm' ? 'h-[1.75rem] min-h-6 gap-1.5 px-3' : 'h-[2.625rem] min-h-8 gap-2 px-[1.125rem]'

  return (
    <a
      href={href}
      onClick={(e) => {
        if (onClick) {
          e.preventDefault()
          onClick()
        }
      }}
      className={`group relative isolate inline-flex shrink-0 items-center overflow-hidden whitespace-nowrap rounded-full border font-medium transition-colors duration-500 ease-out-expo before:absolute before:inset-0 before:-z-10 before:translate-y-[101%] before:rounded-full before:transition-transform before:duration-500 before:ease-out-expo hover:before:translate-y-0 ${toneCls} ${sizeCls} ${uppercase ? 'uppercase tracking-[0.02em]' : ''} ${className}`}
    >
      <span className={size === 'sm' ? 't-micro' : 't-micro lg:text-[0.625rem]'}>{children}</span>
      {icon === 'up-right' && (
        <ArrowUpRight className="size-[max(0.75rem,11px)] transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
      )}
      {icon === 'right' && (
        <ArrowRight className="size-[max(0.625rem,10px)] transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5" />
      )}
    </a>
  )
}
