import { ScaleToFit } from './components/ScaleToFit'
import { Header } from './components/Header'
import { HeroSkyline } from './components/HeroSkyline'
import { MetricsRow } from './components/MetricsRow'
import { CommandCenter } from './components/CommandCenter'
import { GlobalStatus } from './components/GlobalStatus'
import { SystemMetrics } from './components/SystemMetrics'
import { BottomNavigation } from './components/BottomNavigation'
import { BottomUtilityBar } from './components/BottomUtilityBar'

export default function App() {
  return (
    <ScaleToFit>
      <Header />
      <HeroSkyline />
      <MetricsRow />
      <CommandCenter />
      <section
        className="grid shrink-0"
        style={{
          gridTemplateColumns: '0.85fr 1.15fr',
          gap: 'calc(var(--u) * 1.2)',
          height: 'calc(var(--u) * 28)',
        }}
      >
        <GlobalStatus />
        <SystemMetrics />
      </section>
      <BottomNavigation />
      <BottomUtilityBar />
    </ScaleToFit>
  )
}
