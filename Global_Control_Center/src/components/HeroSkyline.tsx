import { motion } from 'framer-motion'
import smartCity from '../assets/smart-city-skyline.png'

export function HeroSkyline() {
  return (
    <section className="relative shrink-0">
      <div
        className="relative overflow-hidden"
        style={{
          height: 'calc(var(--u) * 30)',
          borderRadius: 'var(--radius)',
          border: '1.5px solid rgba(0,200,230,0.55)',
          boxShadow:
            '0 0 0 1px rgba(0,160,200,0.12), 0 0 18px rgba(0,160,220,0.22), 0 10px 28px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.18)',
        }}
      >
        <img
          src={smartCity}
          alt="Smart city skyline"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: 'center 32%', filter: 'saturate(1.2) contrast(1.15) brightness(0.82)' }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(1,4,12,0.72) 0%, rgba(2,6,16,0.35) 40%, rgba(1,4,12,0.78) 100%), radial-gradient(ellipse at 50% 58%, rgba(0,160,220,0.28), transparent 58%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-35 mix-blend-screen pointer-events-none"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,229,255,0.1) 2px, rgba(0,229,255,0.1) 4px)',
            animation: 'scan-lines 3s linear infinite',
          }}
        />

        <motion.div
          className="absolute left-1/2 top-[50%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          animate={{ rotate: 360 }}
          transition={{ duration: 26, ease: 'linear', repeat: Infinity }}
          style={{
            width: '32%',
            aspectRatio: '1',
            borderRadius: '50%',
            border: '2px solid rgba(0,234,255,0.5)',
            boxShadow: '0 0 50px rgba(0,229,255,0.55), inset 0 0 30px rgba(0,200,255,0.3)',
          }}
        />
        <div
          className="absolute left-1/2 top-[50%] -translate-x-1/2 -translate-y-1/2 pointer-events-none rounded-full"
          style={{
            width: '22%',
            aspectRatio: '1',
            background: 'radial-gradient(circle, rgba(80,220,255,0.85), rgba(0,120,220,0.25) 50%, transparent 70%)',
            filter: 'blur(2px)',
            boxShadow: '0 0 70px rgba(0,210,255,0.85)',
          }}
        />

        <div
          className="absolute inset-x-0 flex flex-col items-center text-center px-3"
          style={{ top: '10%' }}
        >
          <h2
            className="metallic-title metallic-hero"
            style={{
              fontSize: 'calc(var(--u) * 4)',
              letterSpacing: '0.16em',
              lineHeight: 1.05,
            }}
          >
            GLOBAL CONTROL CENTER
          </h2>
          <p
            className="uppercase"
            style={{
              marginTop: 'calc(var(--u) * 1)',
              fontSize: 'calc(var(--u) * 1.35)',
              letterSpacing: '0.18em',
              color: 'rgba(210, 235, 255, 0.95)',
              fontWeight: 600,
            }}
          >
            SOVEREIGN COMMAND. INTELLIGENT ECOSYSTEM. LIMITLESS POSSIBILITIES.
          </p>
        </div>

        <div
          className="absolute left-[8%] right-[8%] bottom-[5%] pointer-events-none"
          style={{
            height: '24%',
            background: 'radial-gradient(ellipse at center, rgba(0,229,255,0.55), transparent 72%)',
            filter: 'blur(12px)',
          }}
        />
      </div>
    </section>
  )
}
