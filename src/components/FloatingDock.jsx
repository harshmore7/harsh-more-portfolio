import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'

const items = [
  { icon: Github,   href: 'https://github.com/harshmore7',          label: 'GitHub',   em: true  },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/harshvmore/', label: 'LinkedIn', em: false },
  { icon: Mail,     href: 'mailto:harshvmore1@gmail.com',            label: 'Email',    em: true  },
]

function DockItem({ icon: Icon, href, label, em }) {
  const [hovered, setHovered] = useState(false)
  const colorClass = em
    ? 'hover:text-em hover:bg-em-glow hover:border-em/40'
    : 'hover:text-eb hover:bg-eb-glow hover:border-eb/40'

  return (
    <div
      className="relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Tooltip above */}
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, y: 4, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.88 }}
            transition={{ duration: 0.14 }}
            className="absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg glass-strong border border-border text-bright text-[10px] font-mono whitespace-nowrap pointer-events-none z-[110]"
          >
            {label}
            {/* little arrow */}
            <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-border" />
          </motion.span>
        )}
      </AnimatePresence>

      <motion.a
        href={href}
        target={href.startsWith('mailto') ? undefined : '_blank'}
        rel="noopener noreferrer"
        aria-label={label}
        className={`flex items-center justify-center w-11 h-11 rounded-xl text-muted border border-transparent transition-all duration-200 ${colorClass}`}
        whileHover={{ scale: 1.18, y: -4 }}
        whileTap={{ scale: 0.9 }}
      >
        <Icon size={18} />
      </motion.a>
    </div>
  )
}

function TopItem() {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      className="relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, y: 4, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.88 }}
            transition={{ duration: 0.14 }}
            className="absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg glass-strong border border-border text-bright text-[10px] font-mono whitespace-nowrap pointer-events-none z-[110]"
          >
            Back to top
            <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-border" />
          </motion.span>
        )}
      </AnimatePresence>
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className="flex items-center justify-center w-11 h-11 rounded-xl text-muted border border-transparent hover:text-em hover:bg-em-glow hover:border-em/40 transition-all duration-200"
        whileHover={{ scale: 1.18, y: -4 }}
        whileTap={{ scale: 0.9 }}
      >
        <ArrowUp size={18} />
      </motion.button>
    </div>
  )
}

export default function FloatingDock() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const check = () => setVisible(window.scrollY > 380)
    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="dock"
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0,  scale: 1    }}
          exit={{ opacity: 0, y: 24, scale: 0.94 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          // z-[100] beats any section content; pointer-events-none on wrapper
          // so clicks pass through the invisible parts
          className="fixed bottom-7 left-1/2 -translate-x-1/2 z-[100] pointer-events-none"
          style={{ willChange: 'transform, opacity' }}
        >
          <div
            className="flex items-center gap-1.5 px-3 py-2.5 rounded-2xl pointer-events-auto"
            style={{
              background: 'rgba(10, 14, 20, 0.88)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(48,54,61,0.9)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.03)',
            }}
          >
            {items.map((item) => (
              <DockItem key={item.label} {...item} />
            ))}

            {/* Divider */}
            <div className="w-px h-5 bg-border/70 mx-1 shrink-0" />

            <TopItem />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
