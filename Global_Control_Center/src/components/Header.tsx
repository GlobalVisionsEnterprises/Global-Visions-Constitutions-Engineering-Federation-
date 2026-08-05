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
    <header
      className="flex items-center justify-between shrink-0"
      style={{ gap: 'calc(var(--u) * 2)' }}
    >
      <div className="flex items-center min-w-0" style={{ gap: 'calc(var(--u) * 2.2)' }}>
        <img
          src={gvLogo}
          alt="GV"
          className="rounded-full object-cover shrink-0"
          style={{
            width: 'calc(var(--u) * 11.8)',
            height: 'calc(var(--u) * 11.8)',
            boxShadow:
              '0 0 22px rgba(0,220,255,0.55), 0 0 8px rgba(240,197,106,0.4)',
            border: '1.5px solid rgba(210,240,255,0.65)',
          }}
        />
        <div className="min-w-0">
          <h1
            className="metallic-title leading-none"
            style={{
              fontSize: 'calc(var(--u) * 3.9)',
              letterSpacing: '0.16em',
            }}
          >
            GLOBAL VISIONS
          </h1>
          <p
            className="uppercase leading-tight"
            style={{
              marginTop: 'calc(var(--u) * 1.1)',
              fontSize: 'calc(var(--u) * 1.65)',
              letterSpacing: '0.14em',
              color: 'var(--muted)',
              fontWeight: 500,
            }}
          >
            AUTONOMOUS. INTELLIGENT ECOSYSTEM. LIMITLESS POSSIBILITIES.
          </p>
        </div>
      </div>

      <div className="flex items-center shrink-0" style={{ gap: 'calc(var(--u) * 2)' }}>
        <div className="flex items-center" style={{ gap: 'calc(var(--u) * 1.6)' }}>
          <img
            src={adminAvatar}
            alt="Supreme Admin"
            className="rounded-full object-cover"
            style={{
              width: 'calc(var(--u) * 9)',
              height: 'calc(var(--u) * 9)',
              border: '1.5px solid rgba(0,220,255,0.55)',
              boxShadow: '0 0 18px rgba(0,200,255,0.45)',
            }}
          />
          <div className="leading-tight text-right">
            <div
              className="font-semibold uppercase"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'calc(var(--u) * 1.8)',
                letterSpacing: '0.12em',
                color: 'var(--silver)',
              }}
            >
              Supreme Admin
            </div>
            <div
              className="uppercase"
              style={{
                fontSize: 'calc(var(--u) * 1.55)',
                letterSpacing: '0.14em',
                color: 'var(--cyan-bright)',
                marginTop: 2,
              }}
            >
              Tier 3 Omni
            </div>
          </div>
        </div>

        <GlassPanel
          className="text-right"
          style={{
            padding: 'calc(var(--u) * 1.4) calc(var(--u) * 2.2)',
            minWidth: 'calc(var(--u) * 23)',
            borderRadius: 'calc(var(--u) * 2.4)',
          }}
        >
          <div className="leading-tight">
            <div
              className="font-bold"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'calc(var(--u) * 2.8)',
                letterSpacing: '0.06em',
                color: 'var(--cyan-bright)',
                textShadow: '0 0 14px rgba(0,230,255,0.5)',
              }}
            >
              {now.time}
            </div>
            <div
              className="uppercase"
              style={{
                fontSize: 'calc(var(--u) * 1.35)',
                letterSpacing: '0.1em',
                color: 'var(--muted)',
                marginTop: 2,
              }}
            >
              {now.date}
            </div>
            <div
              className="uppercase"
              style={{
                fontSize: 'calc(var(--u) * 1.2)',
                letterSpacing: '0.16em',
                color: 'rgba(160,210,240,0.7)',
                marginTop: 3,
              }}
            >
              System Time
            </div>
          </div>
        </GlassPanel>
      </div>
    </header>
  )
}
