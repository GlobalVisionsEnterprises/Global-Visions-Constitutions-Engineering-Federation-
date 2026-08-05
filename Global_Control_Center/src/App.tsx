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
      <section className="grid grid-cols-[0.85fr_1.15fr] gap-1.5 shrink-0" style={{ height: 128 }}>
        <GlobalStatus />
        <SystemMetrics />
      </section>
      <BottomNavigation />
      <BottomUtilityBar />
    </ScaleToFit>
  )
}
