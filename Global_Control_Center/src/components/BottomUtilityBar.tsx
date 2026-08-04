import { Bell, Menu, Search } from 'lucide-react'
import { GlassPanel } from './GlassPanel'

export function BottomUtilityBar() {
  return (
    <GlassPanel className="px-5 py-2.5" style={{ borderRadius: 12 }}>
      <div className="flex items-center justify-between">
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg transition-colors hover:bg-white/5"
          aria-label="Menu"
        >
          <Menu size={18} color="var(--cyan-bright)" strokeWidth={1.8} />
        </button>

        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg transition-colors hover:bg-white/5"
          aria-label="Search"
        >
          <Search size={18} color="var(--cyan-bright)" strokeWidth={1.8} />
        </button>

        <button
          type="button"
          className="relative flex h-9 w-9 items-center justify-center rounded-lg transition-colors hover:bg-white/5"
          aria-label="Notifications"
        >
          <Bell size={18} color="var(--cyan-bright)" strokeWidth={1.8} />
          <span
            className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full"
            style={{
              background: '#ff5d5d',
              boxShadow: '0 0 8px rgba(255,93,93,0.8)',
            }}
          />
        </button>
      </div>
    </GlassPanel>
  )
}
