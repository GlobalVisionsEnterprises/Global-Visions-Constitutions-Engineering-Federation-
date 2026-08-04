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
    <div className="app-shell">
      <Header />
      <HeroSkyline />
      <MetricsRow />
      <CommandCenter />
      <section className="grid grid-cols-1 xl:grid-cols-[0.9fr_2.1fr] gap-3.5">
        <GlobalStatus />
        <SystemMetrics />
      </section>
      <BottomNavigation />
      <BottomUtilityBar />
    </div>
  )
}
