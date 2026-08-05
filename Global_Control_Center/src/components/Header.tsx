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
      style={{ gap: 'calc(var(--u) * 1.4)' }}
    >
      <div
        className="flex items-center min-w-0"
        style={{ gap: 'calc(var(--u) * 1.3)' }}
      >
        <img
          src={gvLogo}
          alt="GV"
          className="rounded-full object-cover shrink-0"
          style={{
            width: 'calc(var(--u) * 8.6)',
            height: 'calc(var(--u) * 8.6)',
            boxShadow: '0 0 10px rgba(0,200,240,0.35)',
            border: '1.5px solid rgba(200,235,255,0.5)',
          }}
        />
        <div className="min-w-0">
          <h1
            className="metallic-title leading-none whitespace-nowrap"
            style={{
              fontSize: 'calc(var(--u) * 2.75)',
              letterSpacing: '0.035em',
            }}
          >
            Global Visions
          </h1>
          <p
            className="leading-tight whitespace-nowrap overflow-hidden text-ellipsis"
            style={{
              marginTop: 'calc(var(--u) * 0.5)',
              fontSize: 'calc(var(--u) * 1)',
              letterSpacing: '0.01em',
              color: 'var(--muted)',
              fontWeight: 500,
              maxWidth: '100%',
            }}
          >
            Autonomous. Intelligent Ecosystem. Limitless Possibilities.
          </p>
        </div>
      </div>

      <div
        className="flex items-center shrink-0"
        style={{ gap: 'calc(var(--u) * 1.3)' }}
      >
        <div className="flex items-center" style={{ gap: 'calc(var(--u) * 1)' }}>
          <img
            src={adminAvatar}
            alt="Supreme Admin"
            className="rounded-full object-cover shrink-0"
            style={{
              width: 'calc(var(--u) * 5.8)',
              height: 'calc(var(--u) * 5.8)',
              border: '1.5px solid rgba(0,220,255,0.5)',
              boxShadow: '0 0 8px rgba(0,200,255,0.3)',
            }}
          />
          <div className="leading-tight text-right whitespace-nowrap">
            <div
              className="font-semibold uppercase"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'calc(var(--u) * 1.15)',
                letterSpacing: '0.06em',
                color: 'var(--silver)',
              }}
            >
              Supreme Admin
            </div>
            <div
              className="uppercase"
              style={{
                fontSize: 'calc(var(--u) * 1)',
                letterSpacing: '0.08em',
                color: 'var(--cyan-bright)',
                marginTop: 1,
              }}
            >
              Tier 3 Omni
            </div>
          </div>
        </div>

        <GlassPanel
          className="text-right shrink-0"
          style={{
            padding: 'calc(var(--u) * 0.85) calc(var(--u) * 1.3)',
            minWidth: 'calc(var(--u) * 15.5)',
            borderRadius: 'calc(var(--u) * 1.5)',
          }}
        >
          <div className="leading-tight whitespace-nowrap">
            <div
              className="font-bold"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'calc(var(--u) * 1.75)',
                letterSpacing: '0.03em',
                color: 'var(--cyan-bright)',
                textShadow: '0 0 8px rgba(0,230,255,0.4)',
              }}
            >
              {now.time}
            </div>
            <div
              className="uppercase"
              style={{
                fontSize: 'calc(var(--u) * 0.85)',
                letterSpacing: '0.06em',
                color: 'var(--muted)',
                marginTop: 1,
              }}
            >
              {now.date}
            </div>
            <div
              className="uppercase"
              style={{
                fontSize: 'calc(var(--u) * 0.75)',
                letterSpacing: '0.1em',
                color: 'rgba(160,210,240,0.65)',
                marginTop: 1,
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
