import { useEffect, useState } from 'react'

type ScrollRailProps = {
  containerRef: React.RefObject<HTMLDivElement | null>
}

export function ScrollRail({ containerRef }: ScrollRailProps) {
  const [thumbTop, setThumbTop] = useState(4)
  const [thumbHeight, setThumbHeight] = useState(54)
  const [dragging, setDragging] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const update = () => {
      const { scrollTop, scrollHeight, clientHeight } = el
      if (scrollHeight <= clientHeight) {
        setThumbTop(4)
        setThumbHeight(Math.max(clientHeight - 8, 40)
        )
        return
      }
      const track = clientHeight - 8
      const ratio = clientHeight / scrollHeight
      const height = Math.max(ratio * track, 42)
      const maxTop = track - height
      const top = 4 + (scrollTop / (scrollHeight - clientHeight)) * maxTop
      setThumbHeight(height)
      setThumbTop(top)
    }

    update()
    el.addEventListener('scroll', update)
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [containerRef])

  useEffect(() => {
    if (!dragging) return
    const el = containerRef.current
    if (!el) return

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      const y = event.clientY - rect.top
      const track = el.clientHeight - 8
      const maxTop = track - thumbHeight
      const nextTop = Math.min(Math.max(y - thumbHeight / 2, 0), maxTop)
      const scrollable = el.scrollHeight - el.clientHeight
      el.scrollTop = (nextTop / maxTop) * scrollable
    }

    const onUp = () => setDragging(false)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
  }, [dragging, containerRef, thumbHeight])

  return (
    <div className="scroll-rail self-stretch my-1">
      <div
        className="scroll-thumb"
        style={{ top: thumbTop, height: thumbHeight }}
        onPointerDown={() => setDragging(true)}
        role="scrollbar"
        aria-controls="command-grid"
        aria-valuenow={Math.round(thumbTop)}
      />
    </div>
  )
}
