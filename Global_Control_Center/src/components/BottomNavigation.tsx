import {
  AlertTriangle,
  Crosshair,
  FileText,
  LayoutDashboard,
  Settings,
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
  { id: 'scan', label: 'System Scan', icon: Crosshair },
  { id: 'monitor', label: 'System Monitor', icon: FileText },
  { id: 'emergency', label: 'Emergency Protocol', icon: AlertTriangle, danger: true },
  { id: 'settings', label: 'Settings', icon: Settings },
]

export function BottomNavigation() {
  const [active, setActive] = useState('dashboard')

  return (
    <nav className="grid grid-cols-5 gap-1.5 shrink-0">
      {items.map((item) => {
        const Icon = item.icon
        const isActive = active === item.id
        return (
          <GlassPanel
            key={item.id}
            as="button"
            variant="button"
            active={isActive}
            className="px-1 py-1.5 min-h-[40px]"
            style={{ borderRadius: 10 }}
            onClick={() => setActive(item.id)}
          >
            <div className="flex h-full flex-col items-center justify-center gap-0.5">
              <Icon
                size={12}
                strokeWidth={1.8}
                color={item.danger ? '#ff5d5d' : isActive ? 'var(--cyan-bright)' : 'var(--silver)'}
              />
              <span
                className="text-[5.5px] uppercase tracking-[0.04em] font-semibold text-center leading-tight"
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
