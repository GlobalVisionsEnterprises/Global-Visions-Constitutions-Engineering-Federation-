import type { CSSProperties, ReactNode } from 'react'

type GlassPanelProps = {
  children: ReactNode
  className?: string
  style?: CSSProperties
  variant?: 'panel' | 'tile' | 'button'
  active?: boolean
  onClick?: () => void
  as?: 'div' | 'button'
}

export function GlassPanel({
  children,
  className = '',
  style,
  variant = 'panel',
  active = false,
  onClick,
  as = 'div',
}: GlassPanelProps) {
  const classes = [
    'glass',
    variant === 'tile' ? 'glass-tile' : '',
    variant === 'button' || as === 'button' ? 'glass-btn' : '',
    active ? 'active' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = <div className="glass-inner relative">{children}</div>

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
