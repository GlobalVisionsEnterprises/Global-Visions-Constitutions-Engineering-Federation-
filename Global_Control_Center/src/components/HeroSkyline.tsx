import { motion } from 'framer-motion'
import smartCity from '../assets/smart-city-skyline.png'

export function HeroSkyline() {
  return (
    <section className="relative">
      <div className="text-center mb-3">
        <h2 className="metallic-title metallic-hero">GLOBAL CONTROL CENTER</h2>
        <p
          className="mt-2 text-[13px] md:text-[15px] uppercase tracking-[0.28em]"
          style={{ color: 'rgba(150, 210, 240, 0.85)', fontWeight: 500 }}
        >
          Manage Assets, Strategize Growth, Optimize Performance
        </p>
      </div>

      <div
        className="relative overflow-hidden rounded-[22px] border"
        style={{
          borderColor: 'rgba(0,229,255,0.45)',
          boxShadow:
            '0 20px 50px rgba(0,0,0,0.55), 0 0 40px rgba(0,180,255,0.18), inset 0 1px 0 rgba(255,255,255,0.15)',
          height: 'clamp(210px, 28vw, 320px)',
        }}
      >
        <img
          src={smartCity}
          alt="Futuristic smart city skyline"
          className="absolute inset-0 h-full w-full object-cover object-[center_40%]"
        />

        {/* Atmospheric overlays */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(2,8,20,0.15) 0%, transparent 35%, rgba(2,10,24,0.35) 100%), radial-gradient(ellipse at 50% 70%, rgba(0,180,255,0.18), transparent 55%)',
          }}
        />

        {/* Holographic scan lines */}
        <div
          className="absolute inset-0 pointer-events-none opacity-25 mix-blend-screen"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,229,255,0.08) 2px, rgba(0,229,255,0.08) 4px)',
            animation: 'scan-lines 3s linear infinite',
          }}
        />

        {/* Floating hologram ring cue */}
        <motion.div
          className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          animate={{ rotate: 360 }}
          transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
          style={{
            width: '18%',
            aspectRatio: '1',
            borderRadius: '50%',
            border: '1px solid rgba(0,229,255,0.35)',
            boxShadow: '0 0 30px rgba(0,229,255,0.25)',
          }}
        />

        {/* Energy platform glow */}
        <div
          className="absolute left-[8%] right-[8%] bottom-[8%] h-[18%] pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(0,229,255,0.45), transparent 70%)',
            filter: 'blur(8px)',
          }}
        />
      </div>
    </section>
  )
}
