import { Cpu, Database, Network, Waves } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { GlassPanel } from './GlassPanel'

type Row = {
  label: string
  value: string
  side: string
  icon: LucideIcon
}

const rows: Row[] = [
  {
    label: 'Data Streams',
    value: '128.73 Tbps',
    side: 'Live Throughput',
    icon: Waves,
  },
  {
    label: 'Active Connections',
    value: '15.39M',
    side: 'Global Connections',
    icon: Network,
  },
  {
    label: 'AI Processing Power',
    value: '248.59 PFLOPS',
    side: 'Total Compute',
    icon: Cpu,
  },
  {
    label: 'Storage Utilization',
    value: '42.7%',
    side: 'of 100 PB',
    icon: Database,
  },
]

export function SystemMetrics() {
  return (
    <GlassPanel className="px-2.5 py-2 h-full breathing">
      <div
        className="text-[7.5px] uppercase tracking-[0.16em] mb-1.5"
        style={{ color: 'var(--muted)', fontFamily: 'var(--font-display)' }}
      >
        System Metrics
      </div>
      <div className="flex flex-col gap-1">
        {rows.map((row) => {
          const Icon = row.icon
          return (
            <div
              key={row.label}
              className="flex items-center justify-between gap-2 rounded-lg px-1.5 py-1"
              style={{
                background: 'rgba(0, 40, 70, 0.28)',
                border: '1px solid rgba(0,229,255,0.16)',
              }}
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <Icon size={11} color="var(--cyan-bright)" strokeWidth={1.8} />
                <div className="min-w-0 leading-tight">
                  <div className="text-[7px] uppercase tracking-[0.08em]" style={{ color: 'var(--silver)' }}>
                    {row.label}
                  </div>
                  <div className="text-[9px] font-bold status-green tracking-wide">{row.value}</div>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <span className="led-dot" style={{ width: 5, height: 5 }} />
                <span className="text-[6.5px] uppercase tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
                  {row.side}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </GlassPanel>
  )
}
