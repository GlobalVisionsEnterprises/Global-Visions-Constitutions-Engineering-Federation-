import { Cpu, MemoryStick, Network, Signal, Timer, Zap } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { GlassPanel } from './GlassPanel'

type MetricRow = {
  label: string
  value: string
  icon: LucideIcon
}

type Indicator = {
  label: string
  level: number
}

const rows: MetricRow[] = [
  { label: 'CPU Load', value: '18%', icon: Cpu },
  { label: 'Memory', value: '42%', icon: MemoryStick },
  { label: 'Traffic', value: '1.2 Gbps', icon: Network },
  { label: 'Latency', value: '12 ms', icon: Timer },
  { label: 'Power Grid', value: 'Stable', icon: Zap },
  { label: 'Signal', value: 'Optimal', icon: Signal },
]

const indicators: Indicator[] = [
  { label: 'Latency', level: 92 },
  { label: 'Bandwidth', level: 88 },
  { label: 'Storage', level: 76 },
  { label: 'Uplink', level: 95 },
]

export function SystemMetrics() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[1.4fr_0.8fr] gap-3.5 h-full">
      <GlassPanel className="px-4 py-3.5 h-full" breathing>
        <div
          className="text-[12px] uppercase tracking-[0.2em] mb-3"
          style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-display)' }}
        >
          System Metrics
        </div>
        <div className="flex flex-col gap-2.5">
          {rows.map((row) => {
            const Icon = row.icon
            return (
              <div
                key={row.label}
                className="flex items-center justify-between gap-3 rounded-xl px-2.5 py-2"
                style={{
                  background: 'rgba(0, 40, 70, 0.28)',
                  border: '1px solid rgba(0,229,255,0.18)',
                }}
              >
                <div className="flex items-center gap-2.5">
                  <Icon size={16} color="var(--cyan-bright)" strokeWidth={1.8} />
                  <span
                    className="text-[13px] uppercase tracking-[0.12em]"
                    style={{ color: 'var(--silver)' }}
                  >
                    {row.label}
                  </span>
                </div>
                <span className="text-[13px] font-semibold status-green tracking-wide">
                  {row.value}
                </span>
              </div>
            )
          })}
        </div>
      </GlassPanel>

      <GlassPanel className="px-4 py-3.5 h-full" breathing>
        <div
          className="text-[12px] uppercase tracking-[0.2em] mb-3"
          style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-display)' }}
        >
          Indicators
        </div>
        <div className="flex flex-col gap-3">
          {indicators.map((item) => (
            <div key={item.label}>
              <div className="flex items-center justify-between mb-1.5">
                <span
                  className="text-[12px] uppercase tracking-[0.14em]"
                  style={{ color: 'var(--silver)' }}
                >
                  {item.label}
                </span>
                <span className="text-[11px] status-green">{item.level}%</span>
              </div>
              <div
                className="h-2.5 rounded-sm overflow-hidden"
                style={{
                  background: 'rgba(0,40,70,0.55)',
                  border: '1px solid rgba(0,229,255,0.2)',
                }}
              >
                <div
                  className="h-full"
                  style={{
                    width: `${item.level}%`,
                    background:
                      'linear-gradient(90deg, rgba(34,255,138,0.55), #22ff8a)',
                    boxShadow: '0 0 10px rgba(34,255,138,0.55)',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </GlassPanel>
    </div>
  )
}
