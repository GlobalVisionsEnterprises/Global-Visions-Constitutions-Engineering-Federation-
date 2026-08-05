import { motion } from 'framer-motion'
import smartCity from '../assets/smart-city-skyline.png'

export function HeroSkyline() {
  return (
    <section className="relative shrink-0">
      <div
        className="relative overflow-hidden"
        style={{
          height: 118,
          borderRadius: 14,
          border: '1.5px solid rgba(0,232,255,0.55)',
          boxShadow:
            '0 10px 28px rgba(0,0,0,0.55), 0 0 22px rgba(0,180,255,0.2), inset 0 1px 0 rgba(255,255,255,0.18)',
        }}
      >
        <img
          src={smartCity}
          alt="Smart city skyline"
          className="absolute inset-0 h-full w-full object-cover object-[center_35%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(1,6,18,0.35) 0%, rgba(1,8,20,0.15) 40%, rgba(1,8,20,0.55) 100%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-25 mix-blend-screen pointer-events-none"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,229,255,0.08) 2px, rgba(0,229,255,0.08) 4px)',
            animation: 'scan-lines 3s linear infinite',
          }}
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-3 text-center">
          <h2 className="metallic-title metallic-hero">GLOBAL CONTROL CENTER</h2>
          <p
            className="mt-1.5 text-[7.5px] uppercase tracking-[0.14em] leading-tight"
            style={{ color: 'rgba(180, 220, 245, 0.9)', fontWeight: 600 }}
          >
            Sovereign Command. Intelligent Ecosystem. Limitless Possibilities.
          </p>
        </div>

        <motion.div
          className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, ease: 'linear', repeat: Infinity }}
          style={{
            width: '22%',
            aspectRatio: '1',
            borderRadius: '50%',
            border: '1px solid rgba(0,229,255,0.28)',
            boxShadow: '0 0 20px rgba(0,229,255,0.2)',
          }}
        />
      </div>
    </section>
  )
}
