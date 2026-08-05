import { useEffect, useState } from 'react'

const CANVAS_W = 430
const CANVAS_H = 932

type ScaleToFitProps = {
  children: React.ReactNode
}

export function ScaleToFit({ children }: ScaleToFitProps) {
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const update = () => {
      const pad = 8
      const sx = (window.innerWidth - pad) / CANVAS_W
      const sy = (window.innerHeight - pad) / CANVAS_H
      setScale(Math.min(sx, sy, 1.85))
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return (
    <div className="viewport-stage">
      <div
        className="app-canvas"
        style={
          {
            '--ui-scale': scale,
            '--canvas-w': `${CANVAS_W}px`,
            '--canvas-h': `${CANVAS_H}px`,
          } as React.CSSProperties
        }
      >
        {children}
      </div>
    </div>
  )
}
