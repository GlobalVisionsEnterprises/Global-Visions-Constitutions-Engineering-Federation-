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
    <nav
      className="grid grid-cols-5 shrink-0"
      style={{ gap: 'calc(var(--u) * 1.5)' }}
    >
      {items.map((item) => {
        const Icon = item.icon
        const isActive = active === item.id
        return (
          <GlassPanel
            key={item.id}
            as="button"
            variant="button"
            active={isActive}
            style={{
              padding: 'calc(var(--u) * 1.4) calc(var(--u) * 1.2)',
              minHeight: 'calc(var(--u) * 10)',
              borderRadius: 'calc(var(--u) * 2.8)',
            }}
            onClick={() => setActive(item.id)}
          >
            <div className="flex h-full flex-col items-center justify-center" style={{ gap: 'calc(var(--u) * 0.7)' }}>
              <Icon
                style={{ width: 'calc(var(--u) * 3)', height: 'calc(var(--u) * 3)' }}
                strokeWidth={1.8}
                color={item.danger ? '#ff5d5d' : isActive ? 'var(--cyan-bright)' : 'var(--silver)'}
              />
              <span
                className="uppercase font-semibold text-center leading-tight"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'calc(var(--u) * 1.15)',
                  letterSpacing: '0.06em',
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
