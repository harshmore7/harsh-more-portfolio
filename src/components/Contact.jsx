import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { fadeUp, staggerContainer, staggerItem } from '../animations'
import { Github, Linkedin, Mail, MapPin, ArrowUpRight, Heart } from 'lucide-react'

const socials = [
  {
    icon:    Github,
    label:   'GitHub',
    handle:  '@harshmore7',
    href:    'https://github.com/harshmore7',
    color:   'hover:text-em hover:border-em/40',
    desc:    'Explore my repositories',
  },
  {
    icon:    Linkedin,
    label:   'LinkedIn',
    handle:  'in/harshvmore',
    href:    'https://www.linkedin.com/in/harshvmore/',
    color:   'hover:text-eb hover:border-eb/40',
    desc:    'Connect professionally',
  },
  {
    icon:    Mail,
    label:   'Email',
    handle:  'harshvmore1@gmail.com',
    href:    'mailto:harshvmore1@gmail.com',
    color:   'hover:text-em hover:border-em/40',
    desc:    'For opportunities & collab',
  },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" ref={ref} className="pt-28 pb-4 px-6 relative overflow-hidden">
      {/* Divider gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-em/30 to-transparent" />

      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-80 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at bottom, rgba(0,255,136,0.05) 0%, transparent 70%)' }}
      />

      <div className="max-w-4xl mx-auto text-center">
        {/* Label */}
        <motion.div
          variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0}
          className="flex items-center justify-center gap-3 mb-4"
        >
          <span className="h-px w-16 bg-border" />
          <span className="font-mono text-em text-sm tracking-widest">04 /</span>
          <span className="h-px w-16 bg-border" />
        </motion.div>

        <motion.h2
          variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0.1}
          className="font-display font-extrabold text-4xl md:text-6xl text-bright mb-6"
        >
          Let's Build<br />
          <span className="text-gradient-em">Something Great</span>
        </motion.h2>

        <motion.p
          variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0.2}
          className="text-muted text-base font-body max-w-xl mx-auto leading-relaxed mb-6"
        >
          I'm actively looking for software engineering roles — full-stack, backend, or frontend.
          If you're building something ambitious and need a driven engineer, let's talk.
        </motion.p>

        {/* Location */}
        <motion.div
          variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0.25}
          className="inline-flex items-center gap-2 text-muted text-xs font-mono mb-14"
        >
          <MapPin size={12} className="text-em" />
          Pune, Maharashtra, India · Open to Remote
        </motion.div>

        {/* Social cards */}
        <motion.div
          variants={staggerContainer} initial="hidden" animate={inView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-3 gap-5 mb-14"
        >
          {socials.map(({ icon: Icon, label, handle, href, color, desc }) => (
            <motion.a
              key={label}
              variants={staggerItem}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className={`glass rounded-2xl p-6 border border-border text-center group transition-all duration-300 ${color}`}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="p-3 rounded-xl glass border border-border inline-block mb-4 group-hover:border-inherit transition-all duration-300">
                <Icon size={20} className="text-muted group-hover:inherit transition-colors duration-300" />
              </div>
              <div className="font-display font-bold text-bright text-sm mb-1 group-hover:inherit transition-colors duration-300">
                {label}
              </div>
              <div className="text-muted text-[11px] font-mono mb-2">{handle}</div>
              <div className="text-muted text-[11px] font-body">{desc}</div>
              <motion.div
                className="flex items-center justify-center gap-1 mt-3 text-[10px] font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                style={{ color: 'inherit' }}
              >
                Connect <ArrowUpRight size={10} />
              </motion.div>
            </motion.a>
          ))}
        </motion.div>

        {/* Primary email CTA */}
        <motion.a
          href="mailto:harshvmore1@gmail.com"
          variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0.5}
          className="inline-flex items-center gap-3 px-10 py-4 rounded-2xl bg-em text-void font-display font-bold text-base tracking-wide transition-all duration-300 hover:bg-em-dim hover:shadow-em"
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.96 }}
        >
          <Mail size={18} />
          Say Hello →
        </motion.a>
      </div>

      {/* Footer bottom bar */}
      <motion.div
        variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0.7}
        className="mt-20 pt-8 pb-28 border-t border-border max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4"
      >
        <span className="font-mono text-muted text-xs">
          © {new Date().getFullYear()} Harsh More · Built with React & Framer Motion
        </span>
        <span className="flex items-center gap-1.5 font-mono text-muted text-xs">
          Designed & coded with <Heart size={11} className="text-em fill-em" /> in Pune
        </span>
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 text-muted hover:text-em text-xs font-mono transition-colors duration-200"
          whileHover={{ y: -2 }}
        >
          ↑ Back to top
        </motion.button>
      </motion.div>
    </section>
  )
}
