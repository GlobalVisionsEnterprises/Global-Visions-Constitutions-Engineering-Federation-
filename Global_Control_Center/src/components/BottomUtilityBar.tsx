import { Bell, Menu, Search } from 'lucide-react'
import { GlassPanel } from './GlassPanel'

export function BottomUtilityBar() {
  return (
    <GlassPanel className="px-4 py-1.5 shrink-0" style={{ borderRadius: 10 }}>
      <div className="flex items-center justify-between">
        <button type="button" className="flex h-7 w-7 items-center justify-center" aria-label="Menu">
          <Menu size={14} color="var(--cyan-bright)" strokeWidth={1.8} />
        </button>
        <button type="button" className="flex h-7 w-7 items-center justify-center" aria-label="Search">
          <Search size={14} color="var(--cyan-bright)" strokeWidth={1.8} />
        </button>
        <button
          type="button"
          className="relative flex h-7 w-7 items-center justify-center"
          aria-label="Notifications"
        >
          <Bell size={14} color="var(--cyan-bright)" strokeWidth={1.8} />
          <span
            className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full"
            style={{ background: '#ff5d5d', boxShadow: '0 0 6px rgba(255,93,93,0.8)' }}
          />
        </button>
      </div>
    </GlassPanel>
  )
}
