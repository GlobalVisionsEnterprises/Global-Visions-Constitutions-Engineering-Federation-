import { useRef } from 'react'
import {
  BarChart3,
  Banknote,
  Bitcoin,
  BrainCircuit,
  Building2,
  CloudCog,
  Fingerprint,
  Hexagon,
  Landmark,
  LayoutGrid,
  LineChart,
  MonitorSmartphone,
  RadioTower,
  SatelliteDish,
  Server,
  Shield,
} from 'lucide-react'
import { GlassPanel } from './GlassPanel'
import { CommandTile, type CommandApp } from './CommandTile'
import { ScrollRail } from './ScrollRail'

const apps: CommandApp[] = [
  {
    id: 'cloud-ops',
    title: 'Cloud Operations',
    description: 'Cloud deployment and orchestration.',
    icon: CloudCog,
    color: '#5ef6ff',
  },
  {
    id: 'broadcast',
    title: 'Global Broadcast',
    description: 'Manage worldwide communications and announcements.',
    icon: RadioTower,
    color: '#6ea8ff',
  },
  {
    id: 'cloud-bank',
    title: 'Global Cloud Bank',
    description: 'Cloud-based financial infrastructure.',
    icon: Building2,
    color: '#7dffb2',
  },
  {
    id: 'stablecoins',
    title: 'Global StableCoins',
    description: 'Digital Reserve Infrastructure.',
    icon: Banknote,
    color: '#f0c56a',
  },
  {
    id: 'treasury',
    title: 'Global Treasury',
    description: 'Financial Command & Management',
    icon: Landmark,
    color: '#f0c56a',
  },
  {
    id: 'crypto',
    title: 'Global Crypto Assets',
    description: 'Digital Asset Management',
    icon: Bitcoin,
    color: '#ffb84d',
  },
  {
    id: 'cmgl',
    title: 'CMGL Review Console',
    description: 'Systems control Console',
    icon: MonitorSmartphone,
    color: '#5ef6ff',
  },
  {
    id: 'identity',
    title: 'Global Identity',
    description:
      'Identity verification and authorization and identify management and control and storage.',
    icon: Fingerprint,
    color: '#9ad0ff',
  },
  {
    id: 'finance',
    title: 'Financial Operations',
    description: 'Enterprise financial administration.',
    icon: BarChart3,
    color: '#68e89a',
  },
  {
    id: 'security',
    title: 'Global Security Center',
    description: 'Cybersecurity and threat monitoring.',
    icon: Shield,
    color: '#b56cff',
  },
  {
    id: 'infra',
    title: 'Infrastructure Management',
    description: 'Infrastructure monitoring and control.',
    icon: Server,
    color: '#6ea8ff',
  },
  {
    id: 'comms',
    title: 'Communications',
    description: 'Internal and external communications.',
    icon: SatelliteDish,
    color: '#3ecbff',
  },
  {
    id: 'analytics',
    title: 'Analytics Intelligence',
    description: 'System insights and intelligence.',
    icon: LineChart,
    color: '#5ef6ff',
  },
  {
    id: 'innovation',
    title: 'Global Visions Innovation Center',
    description: 'Design future systems and intelligent engineering.',
    icon: BrainCircuit,
    color: '#b56cff',
  },
  {
    id: 'payments',
    title: 'Payment Infrastructure',
    description: 'Global payment ecosystem.',
    icon: Hexagon,
    color: '#ff9a3c',
  },
]

export function CommandCenter() {
  const gridRef = useRef<HTMLDivElement>(null)

  return (
    <GlassPanel className="px-2 py-1.5 flex-1 min-h-0 breathing">
      <div className="flex h-full flex-col min-h-0">
        <div className="flex items-center justify-between mb-1.5 shrink-0">
          <div className="flex items-center gap-1.5">
            <LayoutGrid size={12} color="var(--cyan-bright)" strokeWidth={1.8} />
            <h3
              className="text-[9px] font-semibold uppercase tracking-[0.14em]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Command Center
            </h3>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              className="glass glass-btn px-2 py-0.5 text-[7px] uppercase tracking-[0.12em]"
              style={{
                color: 'var(--cyan-bright)',
                fontFamily: 'var(--font-display)',
                borderRadius: 8,
              }}
            >
              <span className="relative z-[1]">View All</span>
            </button>
            <LayoutGrid size={11} color="var(--cyan-bright)" strokeWidth={1.8} />
          </div>
        </div>

        <div className="flex gap-1.5 items-stretch flex-1 min-h-0">
          <div
            id="command-grid"
            ref={gridRef}
            className="no-scrollbar flex-1 overflow-y-auto min-h-0"
          >
            <div className="grid grid-cols-4 gap-1.5 auto-rows-[72px]">
              {apps.map((app) => (
                <CommandTile key={app.id} app={app} />
              ))}
            </div>
          </div>
          <ScrollRail containerRef={gridRef} />
        </div>
      </div>
    </GlassPanel>
  )
}
