import type { LucideIcon } from 'lucide-react'
import { motion } from 'framer-motion'
import { GlassPanel } from './GlassPanel'

export type CommandApp = {
  id: string
  title: string
  description: string
  icon: LucideIcon
  color: string
}

export function CommandTile({ app }: { app: CommandApp }) {
  const Icon = app.icon

  return (
    <motion.div whileHover={{ y: -1, scale: 1.015 }} transition={{ duration: 0.12 }} className="h-full">
      <GlassPanel
        variant="tile"
        className="h-full cursor-pointer"
        style={{ padding: 'calc(var(--u) * 0.9) calc(var(--u) * 0.7)' }}
      >
        <div className="flex h-full flex-col items-center justify-between text-center">
          <div
            className="flex items-center justify-center shrink-0"
            style={{
              width: 'calc(var(--u) * 7.4)',
              height: 'calc(var(--u) * 7.4)',
              borderRadius: 'calc(var(--u) * 1.1)',
              color: app.color,
              background: `linear-gradient(155deg, ${app.color}22, rgba(3,10,22,0.5))`,
              border: `1px solid ${app.color}55`,
            }}
          >
            <Icon
              style={{
                width: 'calc(var(--u) * 3.9)',
                height: 'calc(var(--u) * 3.9)',
                filter: `drop-shadow(0 0 3px ${app.color}99)`,
              }}
              color={app.color}
              strokeWidth={1.6}
            />
          </div>

          <div className="flex flex-col items-center w-full" style={{ gap: 'calc(var(--u) * 0.25)' }}>
            <h3
              className="font-bold leading-tight w-full"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'calc(var(--u) * 1.05)',
                letterSpacing: '0.01em',
                color: 'var(--white)',
              }}
            >
              {app.title}
            </h3>
            <p
              className="leading-tight line-clamp-2 w-full"
              style={{
                fontSize: 'calc(var(--u) * 0.82)',
                color: 'rgba(170, 200, 225, 0.72)',
              }}
            >
              {app.description}
            </p>
          </div>

          <span className="led-dot shrink-0" />
        </div>
      </GlassPanel>
    </motion.div>
  )
}
