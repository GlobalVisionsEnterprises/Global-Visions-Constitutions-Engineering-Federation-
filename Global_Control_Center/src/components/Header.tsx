import { useEffect, useState } from 'react'
import gvLogo from '../assets/gv-logo.png'
import adminAvatar from '../assets/admin-avatar.png'
import { GlassPanel } from './GlassPanel'

function formatNow(date: Date) {
  return {
    time: date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }),
    date: date
      .toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
      })
      .toUpperCase(),
  }
}

export function Header() {
  const [now, setNow] = useState(() => formatNow(new Date()))

  useEffect(() => {
    const id = window.setInterval(() => setNow(formatNow(new Date())), 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <header className="flex items-start justify-between gap-2 shrink-0">
      <div className="flex items-center gap-2 min-w-0">
        <img
          src={gvLogo}
          alt="GV"
          className="h-[42px] w-[42px] rounded-full object-cover shrink-0"
          style={{
            boxShadow: '0 0 14px rgba(0,220,255,0.45), 0 0 4px rgba(240,197,106,0.35)',
            border: '1px solid rgba(180,220,255,0.45)',
          }}
        />
        <div className="min-w-0">
          <h1 className="metallic-title text-[13px] leading-none tracking-[0.12em]">
            GLOBAL VISIONS
          </h1>
          <p
            className="mt-1 text-[7.5px] uppercase tracking-[0.08em] leading-tight"
            style={{ color: 'var(--muted)', fontWeight: 600 }}
          >
            Autonomous. Intelligent Ecosystem. Limitless Possibilities.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <div className="flex items-center gap-1.5">
          <img
            src={adminAvatar}
            alt="Supreme Admin"
            className="h-[34px] w-[34px] rounded-full object-cover"
            style={{
              border: '1px solid rgba(0,220,255,0.4)',
              boxShadow: '0 0 10px rgba(0,200,255,0.35)',
            }}
          />
          <div className="leading-tight text-right">
            <div
              className="text-[8px] font-semibold tracking-[0.1em] uppercase"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--silver)' }}
            >
              Supreme Admin
            </div>
            <div
              className="text-[7.5px] tracking-[0.12em] uppercase"
              style={{ color: 'var(--cyan-bright)' }}
            >
              Tier 3 Omni
            </div>
          </div>
        </div>

        <GlassPanel className="px-2 py-1 min-w-[88px]" style={{ borderRadius: 10 }}>
          <div className="text-right leading-tight">
            <div
              className="text-[11px] font-bold tracking-[0.04em]"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--cyan-bright)' }}
            >
              {now.time}
            </div>
            <div className="text-[7px] tracking-[0.08em] uppercase" style={{ color: 'var(--muted)' }}>
              {now.date}
            </div>
            <div
              className="text-[6.5px] tracking-[0.14em] uppercase mt-0.5"
              style={{ color: 'rgba(150,200,230,0.7)' }}
            >
              System Time
            </div>
          </div>
        </GlassPanel>
      </div>
    </header>
  )
}
