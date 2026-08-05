import { Clock3, HeartPulse, ShieldPlus, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { GlassPanel } from './GlassPanel'

type Metric = {
  label: string
  value: string
  status: string
  icon: LucideIcon
  accent: string
}

const metrics: Metric[] = [
  {
    label: 'Ecosystem Health',
    value: '100%',
    status: 'OPTIMAL',
    icon: HeartPulse,
    accent: '#1dff8a',
  },
  {
    label: 'Users Worldwide',
    value: '12.48B',
    status: 'ACTIVE',
    icon: Users,
    accent: '#5eb8ff',
  },
  {
    label: 'System Uptime',
    value: '99.999%',
    status: 'OPERATIONAL',
    icon: Clock3,
    accent: '#1dff8a',
  },
  {
    label: 'Security Status',
    value: 'MAXIMUM',
    status: 'PROTECTED',
    icon: ShieldPlus,
    accent: '#b56cff',
  },
]

export function MetricsRow() {
  return (
    <section
      className="grid grid-cols-4 shrink-0"
      style={{ gap: 'calc(var(--u) * 1.6)' }}
    >
      {metrics.map((metric) => {
        const Icon = metric.icon
        return (
          <GlassPanel
            key={metric.label}
            className="breathing"
            style={{
              padding: 'calc(var(--u) * 1.1) calc(var(--u) * 1.4)',
              borderRadius: 'var(--radius-sm)',
            }}
          >
            <div className="flex items-center" style={{ gap: 'calc(var(--u) * 1.4)' }}>
              <div
                className="flex items-center justify-center shrink-0"
                style={{
                  width: 'calc(var(--u) * 6.5)',
                  height: 'calc(var(--u) * 6.5)',
                  borderRadius: 'calc(var(--u) * 1.4)',
                  color: metric.accent,
                  background: `linear-gradient(160deg, ${metric.accent}45, rgba(4,12,28,0.6) 65%)`,
                  border: `1.5px solid ${metric.accent}88`,
                  boxShadow: `0 0 8px ${metric.accent}55, inset 0 1px 0 rgba(255,255,255,0.25), inset 0 -2px 4px rgba(0,0,0,0.4)`,
                }}
              >
                <Icon
                  style={{
                    width: 'calc(var(--u) * 3.2)',
                    height: 'calc(var(--u) * 3.2)',
                    filter: `drop-shadow(0 0 2px ${metric.accent}88)`,
                  }}
                  color={metric.accent}
                  strokeWidth={1.75}
                />
              </div>
              <div className="min-w-0 leading-[1.05]">
                <div
                  className="uppercase"
                  style={{
                    fontSize: 'calc(var(--u) * 1.35)',
                    letterSpacing: '0.08em',
                    color: 'var(--muted)',
                  }}
                >
                  {metric.label}
                </div>
                <div
                  className="font-bold"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'calc(var(--u) * 2.8)',
                    letterSpacing: '0.04em',
                    color: metric.accent,
                    textShadow: `0 0 6px ${metric.accent}66`,
                    marginTop: 2,
                  }}
                >
                  {metric.value}
                </div>
                <div
                  className="uppercase font-semibold status-green"
                  style={{
                    fontSize: 'calc(var(--u) * 1.3)',
                    letterSpacing: '0.12em',
                    marginTop: 2,
                  }}
                >
                  {metric.status}
                </div>
              </div>
            </div>
          </GlassPanel>
        )
      })}
    </section>
  )
}
