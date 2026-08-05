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
    <motion.div whileHover={{ y: -2, scale: 1.02 }} transition={{ duration: 0.14 }} className="h-full">
      <GlassPanel
        variant="tile"
        className="h-full cursor-pointer"
        style={{ padding: 'calc(var(--u) * 1.2) calc(var(--u) * 0.9)' }}
      >
        <div className="flex h-full flex-col items-center justify-between text-center">
          <div
            className="flex items-center justify-center shrink-0"
            style={{
              width: 'calc(var(--u) * 7.5)',
              height: 'calc(var(--u) * 7.5)',
              borderRadius: 'calc(var(--u) * 1.6)',
              background: `radial-gradient(circle at 30% 25%, ${app.color}88, rgba(4,16,36,0.4))`,
              boxShadow: `0 0 14px ${app.color}77`,
            }}
          >
            <Icon
              style={{ width: 'calc(var(--u) * 3.8)', height: 'calc(var(--u) * 3.8)' }}
              color={app.color}
              strokeWidth={1.5}
            />
          </div>

          <div className="flex flex-col items-center w-full" style={{ gap: 'calc(var(--u) * 0.35)' }}>
            <h3
              className="uppercase font-bold leading-tight w-full"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'calc(var(--u) * 1.35)',
                letterSpacing: '0.04em',
                color: 'var(--white)',
              }}
            >
              {app.title}
            </h3>
            <p
              className="leading-tight line-clamp-2 w-full"
              style={{
                fontSize: 'calc(var(--u) * 1.05)',
                color: 'rgba(195, 220, 245, 0.82)',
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
