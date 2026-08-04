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

        <div className="relative my-2 h-[148px] w-[148px]">
          <div
            className="absolute inset-[-14px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(0,229,255,0.35), transparent 68%)',
              filter: 'blur(6px)',
            }}
          />
          <div
            className="relative h-full w-full overflow-hidden rounded-full"
            style={{
              border: '1px solid rgba(0,229,255,0.45)',
              boxShadow:
                '0 0 28px rgba(0,229,255,0.45), inset 0 0 22px rgba(0,180,255,0.35)',
            }}
          >
            <motion.img
              src={earth}
              alt="Holographic Earth"
              className="h-full w-full object-cover scale-[1.15]"
              animate={{ rotate: 360 }}
              transition={{ duration: 24, ease: 'linear', repeat: Infinity }}
              style={{
                filter: 'saturate(1.25) brightness(1.05)',
              }}
            />
            <div
              className="absolute inset-0 pointer-events-none opacity-45 mix-blend-screen"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,229,255,0.14) 3px, rgba(0,229,255,0.14) 4px)',
                animation: 'scan-lines 2.8s linear infinite',
              }}
            />
          </div>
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
