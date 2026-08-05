import { motion } from 'framer-motion'
import smartCity from '../assets/smart-city-skyline.png'

export function HeroSkyline() {
  return (
    <section className="relative shrink-0">
      <div
        className="relative overflow-hidden"
        style={{
          height: 'calc(var(--u) * 32)',
          borderRadius: 'var(--radius)',
          border: '1.5px solid rgba(140,240,255,0.7)',
          boxShadow:
            '0 0 0 1px rgba(0,220,255,0.22), 0 0 28px rgba(0,180,255,0.28), 0 12px 32px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.25)',
        }}
      >
        <img
          src={smartCity}
          alt="Smart city skyline"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: 'center 38%' }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(2,8,20,0.45) 0%, rgba(2,10,24,0.18) 35%, rgba(2,10,24,0.62) 100%), radial-gradient(ellipse at 50% 55%, rgba(0,180,255,0.22), transparent 55%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-30 mix-blend-screen pointer-events-none"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,229,255,0.08) 2px, rgba(0,229,255,0.08) 4px)',
            animation: 'scan-lines 3s linear infinite',
          }}
        />

        <motion.div
          className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          animate={{ rotate: 360 }}
          transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
          style={{
            width: '28%',
            aspectRatio: '1',
            borderRadius: '50%',
            border: '1.5px solid rgba(0,234,255,0.45)',
            boxShadow:
              '0 0 40px rgba(0,229,255,0.45), inset 0 0 30px rgba(0,200,255,0.25)',
          }}
        />
        <div
          className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 pointer-events-none rounded-full"
          style={{
            width: '18%',
            aspectRatio: '1',
            background:
              'radial-gradient(circle, rgba(80,220,255,0.55), rgba(0,140,255,0.15) 55%, transparent 70%)',
            filter: 'blur(2px)',
            boxShadow: '0 0 50px rgba(0,220,255,0.55)',
          }}
        />

        <div
          className="absolute inset-x-0 flex flex-col items-center text-center px-3"
          style={{ top: '12%' }}
        >
          <h2
            className="metallic-title"
            style={{
              fontSize: 'calc(var(--u) * 4.4)',
              letterSpacing: '0.14em',
              lineHeight: 1.05,
            }}
          >
            GLOBAL CONTROL CENTER
          </h2>
          <p
            className="uppercase"
            style={{
              marginTop: 'calc(var(--u) * 1.4)',
              fontSize: 'calc(var(--u) * 1.55)',
              letterSpacing: '0.16em',
              color: 'rgba(200, 230, 250, 0.92)',
              fontWeight: 600,
            }}
          >
            Sovereign Command. Intelligent Ecosystem. Limitless Possibilities.
          </p>
        </div>

        <div
          className="absolute left-[10%] right-[10%] bottom-[6%] pointer-events-none"
          style={{
            height: '22%',
            background:
              'radial-gradient(ellipse at center, rgba(0,229,255,0.45), transparent 70%)',
            filter: 'blur(10px)',
          }}
        />
      </div>
    </section>
  )
}
