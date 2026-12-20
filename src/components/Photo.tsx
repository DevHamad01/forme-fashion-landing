import { useState } from 'react'

type PhotoProps = {
  src: string
  alt: string
  /** Classes for the clipping wrapper (size, shape, position). */
  className?: string
  /** Classes for the <img> itself (object-position, scale for parallax...). */
  imgClassName?: string
  /** Studio tint shown while the image loads or when it is missing. */
  tone?: 'studio' | 'dark' | 'warm'
  priority?: boolean
  /** Used when `src` is not available (optional images). */
  fallbackSrc?: string
}

const tones = {
  studio: 'from-[#eef0f1] via-[#e4e6e8] to-[#d6d9dc]',
  warm: 'from-[#efe9e2] via-[#e5ddd3] to-[#d8cdc0]',
  dark: 'from-[#3b4237] via-[#262c27] to-[#121512]',
}

/**
 * Image in a clipping wrapper. The wrapper carries the shape; the image is
 * absolutely positioned so animations can scale / move it inside the mask.
 * If the file is not in /public/images yet, a neutral placeholder is shown.
 */
export function Photo({ src, alt, className = '', imgClassName = '', tone = 'studio', priority, fallbackSrc }: PhotoProps) {
  const [current, setCurrent] = useState(src)
  const [missing, setMissing] = useState(false)

  const handleError = () => {
    if (fallbackSrc && current !== fallbackSrc) setCurrent(fallbackSrc)
    else setMissing(true)
  }

  return (
    <div className={`${/\babsolute\b/.test(className) ? '' : 'relative'} overflow-hidden bg-gradient-to-br ${tones[tone]} ${className}`}>
      {missing ? (
        import.meta.env.DEV && (
          <span className="absolute inset-0 flex items-center justify-center p-3 text-center t-micro text-black/35">
            {src.split('/').pop()}
          </span>
        )
      ) : (
        <img
          data-photo
          src={current}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          onError={handleError}
          className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  )
}
