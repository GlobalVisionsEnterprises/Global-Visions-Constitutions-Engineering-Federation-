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
        <motion.div
          className="absolute left-1/2 top-[50%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          animate={{ rotate: 360 }}
          transition={{ duration: 26, ease: 'linear', repeat: Infinity }}
          style={{
            width: '30%',
            aspectRatio: '1',
            borderRadius: '50%',
            border: '1.5px solid rgba(0,224,250,0.4)',
            boxShadow: '0 0 26px rgba(0,210,240,0.3), inset 0 0 16px rgba(0,190,240,0.18)',
          }}
        />
        <div
          className="absolute left-1/2 top-[50%] -translate-x-1/2 -translate-y-1/2 pointer-events-none rounded-full"
          style={{
            width: '19%',
            aspectRatio: '1',
            background: 'radial-gradient(circle, rgba(110,225,255,0.7), rgba(0,120,220,0.18) 55%, transparent 72%)',
            filter: 'blur(1.5px)',
            boxShadow: '0 0 32px rgba(0,200,250,0.4)',
          }}
        />

        <div
          className="absolute inset-x-0 flex flex-col items-center text-center px-3"
          style={{ top: '9%' }}
        >
          <h2
            className="metallic-title metallic-hero"
            style={{
              fontSize: 'calc(var(--u) * 3.6)',
              letterSpacing: '0.13em',
              lineHeight: 1.05,
            }}
          >
            Global Control Center
          </h2>
          <p
            style={{
              marginTop: 'calc(var(--u) * 0.8)',
              fontSize: 'calc(var(--u) * 1.1)',
              letterSpacing: '0.06em',
              color: 'rgba(210, 235, 255, 0.9)',
              fontWeight: 500,
            }}
          >
            Sovereign Command. Intelligent Ecosystem. Limitless Possibilities.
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

        <div
          className="absolute flex flex-col items-center pointer-events-none"
          style={{
            right: '6%',
            top: '32%',
            width: '11%',
            gap: 'calc(var(--u) * 0.35)',
          }}
        >
          <div
            className="w-full flex flex-col items-center"
            style={{
              padding: 'calc(var(--u) * 0.6) calc(var(--u) * 0.3)',
              borderRadius: 'calc(var(--u) * 0.5)',
              background: 'linear-gradient(180deg, rgba(0,140,200,0.22), rgba(0,60,110,0.14))',
              border: '1px solid rgba(0,210,245,0.4)',
              boxShadow: '0 0 12px rgba(0,190,230,0.25), inset 0 0 8px rgba(0,190,230,0.15)',
            }}
          >
            <span
              className="font-bold"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'calc(var(--u) * 1.15)',
                color: 'rgba(220,245,255,0.95)',
                letterSpacing: '0.08em',
              }}
            >
              GV
            </span>
            <div
              className="w-full"
              style={{
                marginTop: 'calc(var(--u) * 0.3)',
                height: 1,
                background: 'rgba(0,210,245,0.3)',
              }}
            />
            {['Global Unity', 'Global Power', 'Global Future'].map((line) => (
              <span
                key={line}
                className="uppercase whitespace-nowrap"
                style={{
                  marginTop: 'calc(var(--u) * 0.35)',
                  fontSize: 'calc(var(--u) * 0.55)',
                  letterSpacing: '0.05em',
                  color: 'rgba(200,230,250,0.85)',
                }}
              >
                {line}
              </span>
            ))}
          </div>
          <div
            className="rounded-full flex items-center justify-center"
            style={{
              width: 'calc(var(--u) * 3.4)',
              height: 'calc(var(--u) * 3.4)',
              border: '1px solid rgba(0,210,245,0.45)',
              background: 'radial-gradient(circle, rgba(0,140,200,0.25), rgba(0,20,45,0.5))',
              boxShadow: '0 0 10px rgba(0,190,230,0.3)',
            }}
          >
            <span
              className="font-bold"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'calc(var(--u) * 1)',
                color: 'rgba(220,245,255,0.9)',
              }}
            >
              GV
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
