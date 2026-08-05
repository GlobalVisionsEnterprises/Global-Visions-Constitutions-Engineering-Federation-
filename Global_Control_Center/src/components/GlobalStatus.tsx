import { motion } from 'framer-motion'
import earth from '../assets/holographic-earth.png'
import { GlassPanel } from './GlassPanel'

export function GlobalStatus() {
  return (
    <GlassPanel
      className="h-full breathing"
      style={{ padding: 'calc(var(--u) * 1.6)' }}
    >
      <div className="flex h-full flex-col items-center justify-between">
        <div
          className="uppercase self-start"
          style={{
            fontSize: 'calc(var(--u) * 1.6)',
            letterSpacing: '0.18em',
            color: 'var(--muted)',
            fontFamily: 'var(--font-display)',
          }}
        >
          Global Status
        </div>

        <div
          className="relative"
          style={{
            width: 'calc(var(--u) * 22)',
            height: 'calc(var(--u) * 22)',
          }}
        >
          <div
            className="absolute rounded-full"
            style={{
              inset: 'calc(var(--u) * -3)',
              background:
                'radial-gradient(circle, rgba(60,235,255,0.55), transparent 68%)',
              filter: 'blur(7px)',
            }}
          />
          <div
            className="relative h-full w-full overflow-hidden rounded-full"
            style={{
              border: '1.5px solid rgba(60,240,255,0.7)',
              boxShadow:
                '0 0 40px rgba(0,229,255,0.7), 0 0 70px rgba(0,200,255,0.3), inset 0 0 20px rgba(0,190,255,0.45)',
            }}
          >
            <motion.img
              src={earth}
              alt="Holographic Earth"
              className="h-full w-full object-cover scale-[1.2]"
              animate={{ rotate: 360 }}
              transition={{ duration: 24, ease: 'linear', repeat: Infinity }}
              style={{ filter: 'saturate(1.5) brightness(1.3) contrast(1.1)' }}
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

        <div className="flex items-center" style={{ gap: 'calc(var(--u) * 1.2)' }}>
          <span className="led-dot" />
          <span
            className="uppercase font-semibold status-green"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'calc(var(--u) * 1.5)',
              letterSpacing: '0.1em',
            }}
          >
            All Systems Operational
          </span>
        </div>
      </div>
    </GlassPanel>
  )
}
