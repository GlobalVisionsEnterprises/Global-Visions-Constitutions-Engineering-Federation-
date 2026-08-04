import { useEffect, useState } from 'react'
import gvLogo from '../assets/gv-logo.png'
import adminAvatar from '../assets/admin-avatar.png'
import { GlassPanel } from './GlassPanel'

function formatSystemTime(date: Date) {
  const datePart = date.toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  })
  const timePart = date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  })
  return { datePart, timePart }
}

export function Header() {
  const [now, setNow] = useState(() => formatSystemTime(new Date()))

  useEffect(() => {
    const id = window.setInterval(() => {
      setNow(formatSystemTime(new Date()))
    }, 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <header className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3.5 min-w-0">
        <div className="relative h-[58px] w-[58px] shrink-0">
          <div
            className="absolute inset-0 rounded-full"
            style={{
              boxShadow:
                '0 0 18px rgba(0,229,255,0.45), inset 0 0 12px rgba(255,255,255,0.25)',
            }}
          />
          <img
            src={gvLogo}
            alt="GV"
            className="relative h-full w-full rounded-full object-cover border border-cyan-300/50"
          />
        </div>
        <div className="min-w-0">
          <h1 className="metallic-title text-[22px] leading-none tracking-[0.12em]">
            GLOBAL VISIONS
          </h1>
          <p
            className="mt-1.5 text-[11px] uppercase tracking-[0.18em] truncate"
            style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-body)' }}
          >
            Offering High-Tech Venture Capital Investments.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <div className="flex items-center gap-3">
          <div className="relative h-[46px] w-[46px]">
            <img
              src={adminAvatar}
              alt="Supreme Admin"
              className="h-full w-full rounded-full object-cover border border-cyan-300/40"
              style={{
                boxShadow: '0 0 14px rgba(0,200,255,0.35)',
              }}
            />
          </div>
          <div className="text-right leading-tight">
            <div
              className="text-[13px] font-semibold tracking-[0.14em] uppercase"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--silver)' }}
            >
              Supreme Admin
            </div>
            <div
              className="text-[11px] tracking-[0.16em] uppercase mt-0.5"
              style={{ color: 'var(--cyan-bright)' }}
            >
              Tier 3 Omni
            </div>
          </div>
        </div>

        <GlassPanel className="px-3.5 py-2 min-w-[126px]" breathing>
          <div className="text-right leading-tight">
            <div
              className="text-[11px] tracking-[0.12em] uppercase"
              style={{ color: 'var(--text-muted)' }}
            >
              {now.datePart}
            </div>
            <div
              className="text-[13px] font-semibold tracking-[0.08em] mt-0.5"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--cyan-bright)' }}
            >
              {now.timePart}
            </div>
          </div>
        </GlassPanel>
      </div>
    </header>
  )
}
