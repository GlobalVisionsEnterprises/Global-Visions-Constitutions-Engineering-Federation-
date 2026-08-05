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
    <section className="grid grid-cols-4 gap-1.5 shrink-0">
      {metrics.map((metric) => {
        const Icon = metric.icon
        return (
          <GlassPanel key={metric.label} className="px-1 py-1.5 breathing" style={{ borderRadius: 11 }}>
            <div className="flex items-center gap-1">
              <div
                className="flex h-6 w-6 items-center justify-center rounded-md shrink-0"
                style={{
                  background: `linear-gradient(160deg, ${metric.accent}44, rgba(8,20,40,0.35))`,
                  border: `1px solid ${metric.accent}99`,
                  boxShadow: `0 0 10px ${metric.accent}55`,
                }}
              >
                <Icon size={12} color={metric.accent} strokeWidth={1.9} />
              </div>
              <div className="min-w-0 leading-[1.05]">
                <div
                  className="text-[5.5px] uppercase tracking-[0.04em]"
                  style={{ color: 'var(--muted)' }}
                >
                  {metric.label}
                </div>
                <div
                  className="text-[9px] font-bold tracking-wide"
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: metric.accent,
                    textShadow: `0 0 8px ${metric.accent}88`,
                  }}
                >
                  {metric.value}
                </div>
                <div className="text-[5.5px] uppercase tracking-[0.08em] status-green font-semibold">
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
