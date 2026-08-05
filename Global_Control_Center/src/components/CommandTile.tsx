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
    <motion.div whileHover={{ y: -2, scale: 1.02 }} transition={{ duration: 0.15 }} className="h-full">
      <GlassPanel variant="tile" className="h-full px-1.5 pt-2 pb-1.5 cursor-pointer">
        <div className="flex h-full flex-col items-center text-center">
          <div
            className="mb-1 flex h-8 w-8 items-center justify-center rounded-lg"
            style={{
              background: `radial-gradient(circle at 30% 25%, ${app.color}66, rgba(8,20,40,0.3))`,
              boxShadow: `0 0 12px ${app.color}55`,
            }}
          >
            <Icon size={18} color={app.color} strokeWidth={1.6} />
          </div>
          <h3
            className="text-[7.5px] font-bold uppercase tracking-[0.04em] leading-tight px-0.5"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--white)' }}
          >
            {app.title}
          </h3>
          <p
            className="mt-0.5 text-[6.5px] leading-[1.15] px-0.5 line-clamp-2"
            style={{ color: 'rgba(190, 220, 240, 0.78)' }}
          >
            {app.description}
          </p>
          <div className="mt-auto pt-1 flex justify-center">
            <span className="led-dot" />
          </div>
        </div>
      </GlassPanel>
    </motion.div>
  )
}
