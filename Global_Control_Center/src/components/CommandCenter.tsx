import { useRef } from 'react'
import {
  BarChart3,
  Bitcoin,
  Building2,
  Cloud,
  Globe2,
  GraduationCap,
  Home,
  Landmark,
  LayoutGrid,
  Network,
  ShieldCheck,
  Store,
  Tractor,
  Truck,
  Wallet,
  Waves,
} from 'lucide-react'
import { GlassPanel } from './GlassPanel'
import { CommandTile, type CommandApp } from './CommandTile'
import { ScrollRail } from './ScrollRail'

const apps: CommandApp[] = [
  {
    id: 'cloud',
    title: 'Cloud Services',
    description: 'Deploy and orchestrate sovereign cloud infrastructure worldwide.',
    icon: Cloud,
    color: '#5ef6ff',
  },
  {
    id: 'network',
    title: 'Global Network',
    description: 'Monitor mesh latency, peering routes, and uplink integrity.',
    icon: Network,
    color: '#6ea8ff',
  },
  {
    id: 'realty',
    title: 'Global Realty',
    description: 'Track portfolio properties, valuations, and occupancy signals.',
    icon: Home,
    color: '#7dffb2',
  },
  {
    id: 'trade',
    title: 'Global Trade Market',
    description: 'Execute cross-border trade flows and market intelligence.',
    icon: Globe2,
    color: '#4fd1ff',
  },
  {
    id: 'banking',
    title: 'Global Banking',
    description: 'Oversee treasury rails, liquidity pools, and settlement.',
    icon: Landmark,
    color: '#f0c56a',
  },
  {
    id: 'crypto',
    title: 'Crypto Exchange',
    description: 'Manage digital asset desks, custody, and risk envelopes.',
    icon: Bitcoin,
    color: '#ffb84d',
  },
  {
    id: 'security',
    title: 'Cyber Security',
    description: 'Active threat defense, audits, and perimeter enforcement.',
    icon: ShieldCheck,
    color: '#b56cff',
  },
  {
    id: 'analytics',
    title: 'Analytics Hub',
    description: 'Live KPI fusion across assets, capital, and operations.',
    icon: BarChart3,
    color: '#5ef6ff',
  },
  {
    id: 'logistics',
    title: 'Logistics Grid',
    description: 'Coordinate fleets, freight corridors, and delivery nodes.',
    icon: Truck,
    color: '#7ec8ff',
  },
  {
    id: 'agri',
    title: 'Agri Systems',
    description: 'Smart farms, yield forecasts, and resource optimization.',
    icon: Tractor,
    color: '#68e89a',
  },
  {
    id: 'marine',
    title: 'Marine Ops',
    description: 'Vessel telemetry, ports, and oceanic supply channels.',
    icon: Waves,
    color: '#3ecbff',
  },
  {
    id: 'education',
    title: 'Edu Network',
    description: 'Federated learning platforms and institutional portals.',
    icon: GraduationCap,
    color: '#9ad0ff',
  },
  {
    id: 'commerce',
    title: 'Commerce OS',
    description: 'Merchant rails, catalogs, and conversion intelligence.',
    icon: Store,
    color: '#ff9a3c',
  },
  {
    id: 'capital',
    title: 'Capital Desk',
    description: 'Venture allocations, deal flow, and portfolio health.',
    icon: Wallet,
    color: '#f0c56a',
  },
  {
    id: 'infra',
    title: 'Infra Assets',
    description: 'Critical facilities, energy nodes, and smart campuses.',
    icon: Building2,
    color: '#6ea8ff',
  },
  {
    id: 'grid',
    title: 'Command Grid',
    description: 'Unified operator surface for mission-critical controls.',
    icon: LayoutGrid,
    color: '#5ef6ff',
  },
]

export function CommandCenter() {
  const gridRef = useRef<HTMLDivElement>(null)

  return (
    <GlassPanel className="px-4 py-3.5" breathing>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <LayoutGrid size={18} color="var(--cyan-bright)" strokeWidth={1.8} />
          <h3
            className="text-[15px] font-semibold uppercase tracking-[0.16em]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Command Center
          </h3>
        </div>
        <button
          type="button"
          className="glass glass-btn px-3 py-1.5 text-[11px] uppercase tracking-[0.16em]"
          style={{
            color: 'var(--cyan-bright)',
            fontFamily: 'var(--font-display)',
            borderRadius: 10,
          }}
        >
          <span className="relative z-[1]">View All</span>
        </button>
      </div>

      <div className="flex gap-3 items-stretch" style={{ height: 360 }}>
        <div
          id="command-grid"
          ref={gridRef}
          className="no-scrollbar flex-1 overflow-y-auto pr-1"
        >
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3.5 pb-1">
            {apps.map((app) => (
              <CommandTile key={app.id} app={app} />
            ))}
          </div>
        </div>
        <ScrollRail containerRef={gridRef} />
      </div>
    </GlassPanel>
  )
}
