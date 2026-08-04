import type { CSSProperties, ReactNode } from 'react'

type GlassPanelProps = {
  children: ReactNode
  className?: string
  style?: CSSProperties
  variant?: 'panel' | 'tile' | 'button'
  active?: boolean
  breathing?: boolean
  shine?: boolean
  onClick?: () => void
  as?: 'div' | 'button'
}

export function GlassPanel({
  children,
  className = '',
  style,
  variant = 'panel',
  active = false,
  breathing = false,
  shine = false,
  onClick,
  as = 'div',
}: GlassPanelProps) {
  const classes = [
    'glass',
    variant === 'tile' ? 'glass-tile' : '',
    variant === 'button' ? 'glass-btn' : '',
    active ? 'active' : '',
    breathing ? 'breathing-glass' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {shine ? (
        <div className="shine-layer" aria-hidden>
          <span />
        </div>
      ) : null}
      <div className="relative z-[1] flex h-full w-full flex-col">{children}</div>
    </>
  )

  if (as === 'button') {
    return (
      <button type="button" className={classes} style={style} onClick={onClick}>
        {content}
      </button>
    )
  }

  return (
    <div className={classes} style={style} onClick={onClick}>
      {content}
    </div>
  )
}
