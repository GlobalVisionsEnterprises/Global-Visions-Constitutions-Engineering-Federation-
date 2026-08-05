import { useEffect, useState } from 'react'

type ScaleToFitProps = {
  children: React.ReactNode
}

/**
 * Edge-to-edge OS canvas: fills the entire viewport on every device.
 * No portrait letterboxing — only minimal safe-area padding.
 */
export function ScaleToFit({ children }: ScaleToFitProps) {
  const [size, setSize] = useState({ w: 0, h: 0, u: 4 })

  useEffect(() => {
    const update = () => {
      const safeTop = parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue('env(safe-area-inset-top)') || '0',
      )
      const safeBottom = parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue('env(safe-area-inset-bottom)') || '0',
      )
      const pad = 4
      const availW = window.innerWidth - pad * 2
      const availH = window.innerHeight - pad * 2 - safeTop - safeBottom

      // Scale unit from the limiting dimension so everything fits without page scroll
      const unit = Math.min(availW / 100, availH / 215)

      document.documentElement.style.setProperty('--u', `${unit}px`)
      document.documentElement.style.setProperty('--canvas-w', `${availW}px`)
      document.documentElement.style.setProperty('--canvas-h', `${availH}px`)
      document.documentElement.style.setProperty('--pad', `${pad}px`)
      document.documentElement.style.setProperty('--gap', `${unit * 0.75}px`)
      document.documentElement.style.setProperty('--radius', `${unit * 3.2}px`)
      document.documentElement.style.setProperty('--radius-sm', `${unit * 2.6}px`)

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
