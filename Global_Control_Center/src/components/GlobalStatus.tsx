import { motion } from 'framer-motion'
import earth from '../assets/holographic-earth.png'
import { GlassPanel } from './GlassPanel'

export function GlobalStatus() {
  return (
    <GlassPanel className="px-4 py-4 h-full min-h-[220px]" breathing shine>
      <div className="flex h-full flex-col items-center justify-between">
        <div
          className="text-[12px] uppercase tracking-[0.2em] self-start"
          style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-display)' }}
        >
          Global Status
        </div>

        <div className="relative my-2 h-[140px] w-[140px]">
          <div
            className="absolute inset-[-10px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(0,229,255,0.28), transparent 68%)',
              filter: 'blur(4px)',
            }}
          />
          <motion.img
            src={earth}
            alt="Holographic Earth"
            className="relative h-full w-full object-contain"
            animate={{ rotate: 360 }}
            transition={{ duration: 24, ease: 'linear', repeat: Infinity }}
            style={{
              filter: 'drop-shadow(0 0 18px rgba(0,229,255,0.55))',
            }}
          />
          <div
            className="absolute inset-0 rounded-full pointer-events-none opacity-40 mix-blend-screen"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,229,255,0.12) 3px, rgba(0,229,255,0.12) 4px)',
              animation: 'scan-lines 2.8s linear infinite',
            }}
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="led-dot" />
          <span
            className="text-[12px] uppercase tracking-[0.16em] font-semibold status-green"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            All Systems Operational
          </span>
        </div>
      </div>
    </GlassPanel>
  )
}
