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

type CommandTileProps = {
  app: CommandApp
}

export function CommandTile({ app }: CommandTileProps) {
  const Icon = app.icon

  return (
    <motion.div whileHover={{ y: -3, scale: 1.015 }} transition={{ duration: 0.18 }}>
      <GlassPanel
        variant="tile"
        className="h-[168px] px-3.5 pt-4 pb-3 cursor-pointer"
        shine
      >
        <div className="flex h-full flex-col items-center text-center">
          <div
            className="mb-2.5 flex h-12 w-12 items-center justify-center rounded-xl"
            style={{
              background: `radial-gradient(circle at 30% 25%, ${app.color}55, rgba(8,20,40,0.35))`,
              boxShadow: `0 0 18px ${app.color}55`,
            }}
          >
            <Icon size={28} color={app.color} strokeWidth={1.6} />
          </div>

          <h3
            className="text-[13px] font-semibold uppercase tracking-[0.08em] leading-tight"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--white)' }}
          >
            {app.title}
          </h3>

          <p
            className="mt-1.5 text-[11px] leading-[1.25] px-1 line-clamp-2"
            style={{ color: 'rgba(200, 225, 245, 0.78)' }}
          >
            {app.description}
          </p>

          <div className="mt-auto pt-2 flex justify-center">
            <span className="led-dot" />
          </div>
        </div>
      </GlassPanel>
    </motion.div>
  )
}
