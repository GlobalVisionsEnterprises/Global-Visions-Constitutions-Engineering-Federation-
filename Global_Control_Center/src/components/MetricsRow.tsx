import { Activity, Building2, Clock3, Shield } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { GlassPanel } from './GlassPanel'

type Metric = {
  label: string
  value: string
  status: string
  icon: LucideIcon
  accent: string
  glow: string
}

const metrics: Metric[] = [
  {
    label: 'System Health',
    value: '100%',
    status: 'ACTIVE',
    icon: Activity,
    accent: '#22ff8a',
    glow: 'rgba(34,255,138,0.45)',
  },
  {
    label: 'Live Assets',
    value: '15,286',
    status: 'ACTIVE',
    icon: Building2,
    accent: '#3db8ff',
    glow: 'rgba(61,184,255,0.45)',
  },
  {
    label: 'High-Up Time',
    value: '99.99%',
    status: 'OPERATIONAL',
    icon: Clock3,
    accent: '#22ff8a',
    glow: 'rgba(34,255,138,0.45)',
  },
  {
    label: 'Security Level',
    value: 'MAXIMUM',
    status: 'SECURE',
    icon: Shield,
    accent: '#b56cff',
    glow: 'rgba(181,108,255,0.5)',
  },
]

export function MetricsRow() {
  return (
    <section className="grid grid-cols-2 xl:grid-cols-4 gap-3.5">
      {metrics.map((metric) => {
        const Icon = metric.icon
        return (
          <GlassPanel
            key={metric.label}
            className="px-4 py-3.5 min-h-[92px]"
            breathing
            shine
          >
            <div className="flex items-center gap-3.5 h-full">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl shrink-0"
                style={{
                  background: `linear-gradient(160deg, ${metric.accent}33, rgba(8,20,40,0.4))`,
                  border: `1px solid ${metric.accent}88`,
                  boxShadow: `0 0 18px ${metric.glow}, inset 0 1px 0 rgba(255,255,255,0.2)`,
                }}
              >
                <Icon size={24} color={metric.accent} strokeWidth={1.75} />
              </div>
              <div className="min-w-0">
                <div
                  className="text-[11px] uppercase tracking-[0.16em]"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {metric.label}
                </div>
                <div
                  className="text-[22px] font-bold leading-none mt-1 tracking-wide"
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: metric.accent,
                    textShadow: `0 0 12px ${metric.glow}`,
                  }}
                >
                  {metric.value}
                </div>
                <div
                  className="text-[11px] uppercase tracking-[0.18em] mt-1.5 status-green"
                  style={{ fontWeight: 600 }}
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
