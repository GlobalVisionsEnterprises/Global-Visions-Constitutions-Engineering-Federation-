import { useEffect, useState } from 'react'

/** Design aspect — phone-first OS canvas that scales to FILL the viewport. */
const DESIGN_W = 430
const DESIGN_H = 932

type ScaleToFitProps = {
  children: React.ReactNode
}

export function ScaleToFit({ children }: ScaleToFitProps) {
  const [{ w, h, u }, setBox] = useState({
    w: DESIGN_W,
    h: DESIGN_H,
    u: 4.3,
  })

  useEffect(() => {
    const update = () => {
      const pad = Math.max(8, Math.min(window.innerWidth, window.innerHeight) * 0.012)
      const availW = window.innerWidth - pad * 2
      const availH = window.innerHeight - pad * 2
      const designAspect = DESIGN_W / DESIGN_H

      let canvasW: number
      let canvasH: number

      // Fill the viewport: prefer using as much space as possible
      // while preserving the OS portrait proportions.
      if (availW / availH > designAspect) {
        canvasH = availH
        canvasW = canvasH * designAspect
      } else {
        canvasW = availW
        canvasH = canvasW / designAspect
      }

      // Unit scale relative to design width — components size off --u
      const unit = canvasW / 100

      document.documentElement.style.setProperty('--u', `${unit}px`)
      document.documentElement.style.setProperty('--canvas-w', `${canvasW}px`)
      document.documentElement.style.setProperty('--canvas-h', `${canvasH}px`)
      document.documentElement.style.setProperty('--pad', `${pad}px`)
      document.documentElement.style.setProperty(
        '--gap',
        `${Math.max(8, canvasH * 0.009)}px`,
      )
      document.documentElement.style.setProperty(
        '--radius',
        `${Math.max(14, canvasW * 0.045)}px`,
      )
      document.documentElement.style.setProperty(
        '--radius-sm',
        `${Math.max(12, canvasW * 0.038)}px`,
      )

      setBox({ w: canvasW, h: canvasH, u: unit })
    }

    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return (
    <div className="viewport-stage">
      <div
        className="app-canvas"
        style={{
          width: w,
          height: h,
          ['--u' as string]: `${u}px`,
        }}
      >
        {children}
      </div>
    </div>
  )
}
