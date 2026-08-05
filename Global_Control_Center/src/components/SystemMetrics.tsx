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
    <GlassPanel
      className="h-full breathing"
      style={{ padding: 'calc(var(--u) * 1.3)' }}
    >
      <div
        className="uppercase"
        style={{
          fontSize: 'calc(var(--u) * 1.6)',
          letterSpacing: '0.18em',
          color: 'var(--muted)',
          fontFamily: 'var(--font-display)',
          marginBottom: 'calc(var(--u) * 1.4)',
        }}
      >
        System Metrics
      </div>
      <div className="flex flex-col" style={{ gap: 'calc(var(--u) * 0.55)' }}>
        {rows.map((row) => {
          const Icon = row.icon
          return (
            <div
              key={row.label}
              className="flex items-center justify-between"
              style={{
                gap: 'calc(var(--u) * 1.2)',
                borderRadius: 'calc(var(--u) * 1.8)',
                padding: 'calc(var(--u) * 0.85) calc(var(--u) * 1.1)',
                borderBottom: '1px solid rgba(0,180,220,0.12)',
                background: 'rgba(0, 45, 80, 0.32)',
                border: '1px solid rgba(0,229,255,0.2)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)',
              }}
            >
              <div className="flex items-center min-w-0" style={{ gap: 'calc(var(--u) * 1.4)' }}>
                <Icon
                  style={{ width: 'calc(var(--u) * 2.6)', height: 'calc(var(--u) * 2.6)' }}
                  color="var(--cyan-bright)"
                  strokeWidth={1.8}
                />
                <div className="min-w-0 leading-tight">
                  <div
                    className="uppercase"
                    style={{
                      fontSize: 'calc(var(--u) * 1.35)',
                      letterSpacing: '0.08em',
                      color: 'var(--silver)',
                    }}
                  >
                    {row.label}
                  </div>
                  <div
                    className="font-bold status-green"
                    style={{
                      fontSize: 'calc(var(--u) * 2)',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {row.value}
                  </div>
                </div>
              </div>
              <div className="flex items-center shrink-0" style={{ gap: 'calc(var(--u) * 0.9)' }}>
                <span className="led-dot" />
                <span
                  className="uppercase"
                  style={{
                    fontSize: 'calc(var(--u) * 1.2)',
                    letterSpacing: '0.06em',
                    color: 'var(--muted)',
                  }}
                >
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
