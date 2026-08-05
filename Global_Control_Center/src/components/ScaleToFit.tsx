import { useEffect, useState } from 'react'

/**
 * Fill the viewport edge-to-edge with zero dead space.
 *
 * Width drives horizontal density (design ~92 virtual units wide).
 * Height is bounded only by the FIXED (non-scrolling) chrome — the
 * Command Center is flex-1 and absorbs all leftover vertical space,
 * so there is never a gap below the bottom navigation.
 */
const WIDTH_UNITS = 90
const FIXED_HEIGHT_BUDGET = 124 // header + hero + metrics + bottom row + nav + utility + gaps + 1 command row minimum

type ScaleToFitProps = {
  children: React.ReactNode
}

export function ScaleToFit({ children }: ScaleToFitProps) {
  const [size, setSize] = useState({ w: 0, h: 0, u: 4 })

  useEffect(() => {
    const update = () => {
      const pad = 3
      const availW = window.innerWidth - pad * 2
      const availH = window.innerHeight - pad * 2
      const unit = Math.min(availW / WIDTH_UNITS, availH / FIXED_HEIGHT_BUDGET)

      document.documentElement.style.setProperty('--u', `${unit}px`)
      document.documentElement.style.setProperty('--canvas-w', `${availW}px`)
      document.documentElement.style.setProperty('--canvas-h', `${availH}px`)
      document.documentElement.style.setProperty('--pad', `${pad}px`)
      document.documentElement.style.setProperty('--gap', `${unit * 0.65}px`)
      document.documentElement.style.setProperty('--radius', `${unit * 1.9}px`)
      document.documentElement.style.setProperty('--radius-sm', `${unit * 1.25}px`)

      setSize({ w: availW, h: availH, u: unit })
    }

    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  if (size.w === 0) return null

  return (
    <div className="viewport-stage">
      <div
        className="app-canvas"
        style={{ width: size.w, height: size.h, ['--u' as string]: `${size.u}px` }}
      >
        {children}
      </div>
    </div>
  )
}
