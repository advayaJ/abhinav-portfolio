import { useState } from 'react'
import { cn } from '../lib/utils'
import { PROFILE } from '../config/assets'

interface SmartImageProps {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  /** Scale of the fallback monogram: text-* tailwind size. */
  monogramSize?: string
  eager?: boolean
}

/**
 * Image with an intentional editorial fallback: if the asset is missing,
 * the frame shows an AJ monogram on paper instead of a broken icon.
 */
export function SmartImage({
  src,
  alt,
  className,
  imgClassName,
  monogramSize = 'text-7xl',
  eager = false,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex flex-col items-center justify-center gap-3 border border-line bg-surface dark:border-linedark dark:bg-graphite',
          className,
        )}
      >
        <span
          className={cn(
            'wordmark text-ink dark:text-white',
            monogramSize,
          )}
        >
          {PROFILE.monogram}
        </span>
        <span className="mono-label text-ink2 dark:text-dim">{PROFILE.name}</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      className={imgClassName}
      // className on wrapper would break img sizing, so callers style the img itself
    />
  )
}
