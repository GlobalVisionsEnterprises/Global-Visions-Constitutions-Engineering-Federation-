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
    <motion.div
      whileHover={{ y: -3, scale: 1.025 }}
      transition={{ duration: 0.16 }}
      className="h-full"
    >
      <GlassPanel
        variant="tile"
        className="h-full cursor-pointer"
        style={{
          padding: 'calc(var(--u) * 1.8) calc(var(--u) * 1.4)',
        }}
      >
        <div className="flex h-full flex-col items-center justify-between text-center">
          <div
            className="flex items-center justify-center"
            style={{
              width: 'calc(var(--u) * 9)',
              height: 'calc(var(--u) * 9)',
              borderRadius: 'calc(var(--u) * 2.2)',
              background: `radial-gradient(circle at 30% 25%, ${app.color}77, rgba(8,20,40,0.25))`,
              boxShadow: `0 0 18px ${app.color}66`,
            }}
          >
            <Icon
              style={{ width: 'calc(var(--u) * 4.6)', height: 'calc(var(--u) * 4.6)' }}
              color={app.color}
              strokeWidth={1.55}
            />
          </div>

          <div className="flex flex-col items-center" style={{ gap: 'calc(var(--u) * 0.6)' }}>
            <h3
              className="uppercase font-bold leading-tight"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'calc(var(--u) * 1.55)',
                letterSpacing: '0.05em',
                color: 'var(--white)',
                paddingInline: 2,
              }}
            >
              {app.title}
            </h3>
            <p
              className="leading-snug line-clamp-2"
              style={{
                fontSize: 'calc(var(--u) * 1.25)',
                color: 'rgba(200, 225, 245, 0.8)',
                paddingInline: 2,
              }}
            >
              {app.description}
            </p>
          </div>

          <span className="led-dot" />
        </div>
      </GlassPanel>
    </motion.div>
  )
}
