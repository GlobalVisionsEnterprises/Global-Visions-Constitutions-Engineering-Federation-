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
            className="flex items-center justify-center shrink-0 icon-glow"
            style={{
              width: 'calc(var(--u) * 8.5)',
              height: 'calc(var(--u) * 8.5)',
              borderRadius: 'calc(var(--u) * 1.2)',
              color: app.color,
              background: `radial-gradient(circle at 30% 25%, ${app.color}99, rgba(2,8,20,0.5))`,
              boxShadow: `0 0 20px ${app.color}aa, 0 0 8px ${app.color}88, inset 0 0 12px ${app.color}44`,
            }}
          >
            <Icon
              style={{ width: 'calc(var(--u) * 4.5)', height: 'calc(var(--u) * 4.5)' }}
              color={app.color}
              strokeWidth={1.45}
            />
          </div>

          <div className="flex flex-col items-center w-full" style={{ gap: 'calc(var(--u) * 0.2)' }}>
            <h3
              className="uppercase font-bold leading-tight w-full"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'calc(var(--u) * 1.28)',
                letterSpacing: '0.05em',
                color: 'var(--white)',
              }}
            >
              {app.title}
            </h3>
            <p
              className="leading-tight line-clamp-2 w-full"
              style={{
                fontSize: 'calc(var(--u) * 0.95)',
                color: 'rgba(170, 200, 225, 0.78)',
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
