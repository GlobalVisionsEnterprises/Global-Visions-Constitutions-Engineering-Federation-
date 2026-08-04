import {
  AlertTriangle,
  LayoutDashboard,
  Radar,
  Settings,
  Activity,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useState } from 'react'
import { GlassPanel } from './GlassPanel'

type NavItem = {
  id: string
  label: string
  icon: LucideIcon
  danger?: boolean
}

const items: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'scan', label: 'System Scan', icon: Radar },
  { id: 'monitor', label: 'System Monitor', icon: Activity },
  { id: 'emergency', label: 'Emergency Protocol', icon: AlertTriangle, danger: true },
  { id: 'settings', label: 'Settings', icon: Settings },
]

export function BottomNavigation() {
  const [active, setActive] = useState('dashboard')

  return (
    <nav className="grid grid-cols-2 md:grid-cols-5 gap-3">
      {items.map((item) => {
        const Icon = item.icon
        const isActive = active === item.id
        return (
          <GlassPanel
            key={item.id}
            as="button"
            variant="button"
            active={isActive}
            className="px-3 py-3.5 min-h-[64px]"
            onClick={() => setActive(item.id)}
          >
            <div className="flex h-full items-center justify-center gap-2.5">
              <Icon
                size={18}
                strokeWidth={1.8}
                color={item.danger ? '#ff5d5d' : isActive ? 'var(--cyan-bright)' : 'var(--silver)'}
              />
              <span
                className="text-[12px] uppercase tracking-[0.12em] font-semibold"
                style={{
                  fontFamily: 'var(--font-display)',
                  color: item.danger
                    ? '#ff8f8f'
                    : isActive
                      ? 'var(--cyan-bright)'
                      : 'var(--silver)',
                }}
              >
                {item.label}
              </span>
            </div>
          </GlassPanel>
        )
      })}
    </nav>
  )
}
