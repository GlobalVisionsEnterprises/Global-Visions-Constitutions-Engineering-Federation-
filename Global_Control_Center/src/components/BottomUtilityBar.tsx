import { Bell, Menu, Search } from 'lucide-react'
import { GlassPanel } from './GlassPanel'

export function BottomUtilityBar() {
  return (
    <GlassPanel
      className="shrink-0"
      style={{
        padding: 'calc(var(--u) * 1.4) calc(var(--u) * 4)',
        borderRadius: 'calc(var(--u) * 2.2)',
      }}
    >
      <div className="flex items-center justify-between">
        <button
          type="button"
          className="flex items-center justify-center"
          style={{ width: 'calc(var(--u) * 7)', height: 'calc(var(--u) * 7)' }}
          aria-label="Menu"
        >
          <Menu
            style={{ width: 'calc(var(--u) * 3.2)', height: 'calc(var(--u) * 3.2)' }}
            color="var(--cyan-bright)"
            strokeWidth={1.8}
          />
        </button>
        <button
          type="button"
          className="flex items-center justify-center"
          style={{ width: 'calc(var(--u) * 7)', height: 'calc(var(--u) * 7)' }}
          aria-label="Search"
        >
          <Search
            style={{ width: 'calc(var(--u) * 3.2)', height: 'calc(var(--u) * 3.2)' }}
            color="var(--cyan-bright)"
            strokeWidth={1.8}
          />
        </button>
        <button
          type="button"
          className="relative flex items-center justify-center"
          style={{ width: 'calc(var(--u) * 7)', height: 'calc(var(--u) * 7)' }}
          aria-label="Notifications"
        >
          <Bell
            style={{ width: 'calc(var(--u) * 3.2)', height: 'calc(var(--u) * 3.2)' }}
            color="var(--cyan-bright)"
            strokeWidth={1.8}
          />
          <span
            className="absolute rounded-full"
            style={{
              top: 'calc(var(--u) * 1.2)',
              right: 'calc(var(--u) * 1.2)',
              width: 'calc(var(--u) * 1.4)',
              height: 'calc(var(--u) * 1.4)',
              background: '#ff5d5d',
              boxShadow: '0 0 8px rgba(255,93,93,0.85)',
            }}
          />
        </button>
      </div>
    </GlassPanel>
  )
}
