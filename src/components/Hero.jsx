import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react'

const ROLES = [
  'Full-Stack Engineer',
  'Daily LeetCode Grinder',
  'Django & Spring Boot Dev',
  'M.Sc. CS Student',
  'Open Source Enthusiast',
]

function TypewriterText({ texts }) {
  const [display, setDisplay]       = useState('')
  const [idx, setIdx]               = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [charIdx, setCharIdx]       = useState(0)

  useEffect(() => {
    const current = texts[idx]
    const speed   = isDeleting ? 40 : 80

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplay(current.slice(0, charIdx + 1))
        setCharIdx(c => c + 1)
        if (charIdx + 1 === current.length) setTimeout(() => setIsDeleting(true), 1800)
      } else {
        setDisplay(current.slice(0, charIdx - 1))
        setCharIdx(c => c - 1)
        if (charIdx - 1 === 0) {
          setIsDeleting(false)
          setIdx(i => (i + 1) % texts.length)
        }
      }
    }, speed)

    return () => clearTimeout(timer)
  }, [charIdx, isDeleting, idx, texts])

  return (
    <span className="text-em font-mono">
      {display}
      <span className="inline-block w-0.5 h-7 bg-em ml-0.5 align-middle animate-pulse" />
    </span>
  )
}

function GridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(48,54,61,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(48,54,61,0.6) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full"
        style={{ background: 'radial-gradient(ellipse, rgba(0,255,136,0.07) 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-0 right-0 w-96 h-96"
        style={{ background: 'radial-gradient(ellipse at top right, rgba(56,189,248,0.06) 0%, transparent 70%)' }}
      />
      {/* Floating particles */}
      <motion.div
        className="absolute top-32 right-1/4 w-1.5 h-1.5 rounded-full bg-em"
        animate={{ y: [-10, 10, -10], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-48 left-1/4 w-1 h-1 rounded-full bg-eb"
        animate={{ y: [10, -10, 10], opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
      <motion.div
        className="absolute top-1/3 left-16 w-1 h-1 rounded-full bg-em"
        animate={{ y: [-8, 8, -8], opacity: [0.2, 0.6, 0.2] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />
    </div>
  )
}

export default function Hero() {
  const scrollToProjects = () => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
  const scrollToContact  = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6"
    >
      <GridBackground />

      {/* ── Main content ── */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">

        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass glow-border-em mb-10"
        >
          <span className="w-2 h-2 rounded-full bg-em shadow-em-sm animate-pulse" />
          <span className="text-em font-mono text-xs tracking-widest uppercase">
            Open to Opportunities · Pune, IN
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-extrabold tracking-tight leading-none mb-6"
          style={{ fontSize: 'clamp(3rem, 9vw, 7rem)' }}
        >
          <span className="text-bright">Harsh</span>
          <br />
          <span className="text-gradient-em">More.</span>
        </motion.h1>

        {/* Typewriter row — fixed height so it never shifts layout */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="h-10 flex items-center justify-center text-xl md:text-2xl font-body font-light mb-4"
        >
          <TypewriterText texts={ROLES} />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="text-muted text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-12 font-body"
        >
          M.Sc. CS at S.P. College · Building robust backends with{' '}
          <span className="text-soft font-medium">Django & Spring Boot</span>, crafting clean frontends
          with <span className="text-soft font-medium">React</span>, and solving{' '}
          <span className="text-em font-medium font-mono">DSA daily</span> on LeetCode — one commit at a time.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
        >
          <motion.button
            onClick={scrollToProjects}
            className="px-8 py-3.5 rounded-xl bg-em text-void font-display font-bold text-sm tracking-wide transition-all duration-300 hover:bg-em-dim hover:shadow-em"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            View My Work
          </motion.button>
          <motion.button
            onClick={scrollToContact}
            className="px-8 py-3.5 rounded-xl glass glow-border-em text-soft font-display font-semibold text-sm tracking-wide transition-all duration-300 hover:text-bright hover:bg-em-glow"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Get In Touch
          </motion.button>
        </motion.div>

        {/* Social row — with thin dividers and labels */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="flex items-center justify-center gap-0"
        >
          {[
            { icon: Github,   href: 'https://github.com/harshmore7',          label: 'GitHub'   },
            { icon: Linkedin, href: 'https://www.linkedin.com/in/harshvmore/', label: 'LinkedIn' },
            { icon: Mail,     href: 'mailto:harshvmore1@gmail.com',            label: 'Email'    },
          ].map(({ icon: Icon, href, label }, i) => (
            <div key={label} className="flex items-center">
              {i > 0 && <span className="w-px h-4 bg-border mx-4" />}
              <motion.a
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={label}
                className="flex items-center gap-2 text-muted hover:text-em transition-colors duration-200 group"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.94 }}
              >
                <Icon size={16} />
                <span className="text-xs font-mono group-hover:text-em transition-colors duration-200">
                  {label}
                </span>
              </motion.a>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Scroll indicator — absolutely pinned to bottom, never overlaps content ── */}
      <motion.button
        onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-muted hover:text-em transition-colors duration-200 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={13} />
        </motion.div>
      </motion.button>
    </section>
  )
}
