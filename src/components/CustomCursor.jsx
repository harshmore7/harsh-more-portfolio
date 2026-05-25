import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ox = useMotionValue(-100)
  const oy = useMotionValue(-100)

  const sx = useSpring(ox, { stiffness: 80, damping: 18 })
  const sy = useSpring(oy, { stiffness: 80, damping: 18 })

  const clickRef = useRef(false)

  useEffect(() => {
    // Only show on non-touch devices
    if ('ontouchstart' in window) return

    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      ox.set(e.clientX)
      oy.set(e.clientY)
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [x, y, ox, oy])

  // Hide on touch
  if (typeof window !== 'undefined' && 'ontouchstart' in window) return null

  return (
    <>
      {/* Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-em pointer-events-none z-[9999]"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
      />
      {/* Ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-em/30 pointer-events-none z-[9998]"
        style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
      />
    </>
  )
}
