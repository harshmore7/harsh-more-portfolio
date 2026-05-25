import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { fadeUp, staggerContainer, staggerItem } from '../animations'

const stackData = [
  {
    category:    'Backend Powerhouses',
    accent:      'em',
    borderClass: 'glow-border-em',
    glowBg:      'bg-em-glow',
    skills: [
      { name: 'Django',      level: 90, icon: '🐍', desc: 'REST APIs, Auth, ORM'      },
      { name: 'Spring Boot', level: 75, icon: '🍃', desc: 'Microservices, JPA, REST'  },
      { name: 'Python',      level: 92, icon: '🐍', desc: 'Scripting, Backend, DS/ML' },
      { name: 'Java',        level: 78, icon: '☕', desc: 'OOP, Collections, Streams' },
    ],
  },
  {
    category:    'Frontend & Tools',
    accent:      'eb',
    borderClass: 'glow-border-eb',
    glowBg:      'bg-eb-glow',
    skills: [
      { name: 'React',        level: 80, icon: '⚛️',  desc: 'Hooks, SPA, Vite'        },
      { name: 'JavaScript',   level: 82, icon: '🌐', desc: 'ES6+, Async, DOM'         },
      { name: 'Tailwind CSS', level: 85, icon: '🎨', desc: 'Utility-first design'     },
      { name: 'Git & GitHub', level: 88, icon: '🔧', desc: 'Version control, CI/CD'  },
    ],
  },
]

function SkillBar({ level, accent, inView, delay = 0 }) {
  return (
    <div className="h-1 rounded-full bg-surface overflow-hidden">
      <motion.div
        className="h-full rounded-full"
        style={{ background: accent === 'em' ? '#00ff88' : '#38bdf8' }}
        initial={{ width: 0 }}
        animate={inView ? { width: `${level}%` } : { width: 0 }}
        transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  )
}

function SkillCard({ skill, accent, inView, delay }) {
  const colorMap = {
    em: { text: 'text-em', glow: 'hover:shadow-em',  border: 'hover:border-em/40',  bg: 'bg-em-glow'  },
    eb: { text: 'text-eb', glow: 'hover:shadow-eb',  border: 'hover:border-eb/40',  bg: 'bg-eb-glow'  },
  }
  const c = colorMap[accent]

  return (
    <motion.div
      className={`glass rounded-xl p-5 border border-border ${c.border} ${c.glow} transition-all duration-300 group cursor-default`}
      whileHover={{ y: -4, scale: 1.02 }}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{skill.icon}</span>
          <div>
            <h4 className={`font-display font-bold text-bright text-sm group-hover:${c.text.replace('text-','text-')} transition-colors duration-200`}>
              {skill.name}
            </h4>
            <p className="text-muted text-[10px] font-mono mt-0.5">{skill.desc}</p>
          </div>
        </div>
        <motion.span
          className={`font-mono text-xs ${c.text} font-medium`}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: delay + 0.8 }}
        >
          {skill.level}%
        </motion.span>
      </div>
      <SkillBar level={skill.level} accent={accent} inView={inView} delay={delay + 0.3} />
    </motion.div>
  )
}

export default function Stack() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="stack" ref={ref} className="py-28 px-6 relative overflow-hidden">
      {/* BG accent */}
      <div className="absolute bottom-0 left-0 w-80 h-80 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at bottom left, rgba(0,255,136,0.04) 0%, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Label */}
        <motion.div
          variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0}
          className="flex items-center gap-3 mb-4"
        >
          <span className="font-mono text-em text-sm tracking-widest">02 /</span>
          <span className="h-px flex-1 max-w-16 bg-border" />
        </motion.div>

        <motion.h2
          variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0.1}
          className="font-display font-bold text-4xl md:text-5xl text-bright mb-4"
        >
          Tech Stack
        </motion.h2>
        <motion.p
          variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0.2}
          className="text-muted text-sm font-body max-w-md mb-16"
        >
          Tools I wield daily. Categorized by where they live in the architecture.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-10">
          {stackData.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: gi * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-2 h-2 rounded-full ${group.accent === 'em' ? 'bg-em shadow-em-sm' : 'bg-eb'}`} />
                <h3 className={`font-display font-bold text-lg ${group.accent === 'em' ? 'text-em' : 'text-eb'}`}>
                  {group.category}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {group.skills.map((skill, si) => (
                  <SkillCard
                    key={skill.name}
                    skill={skill}
                    accent={group.accent}
                    inView={inView}
                    delay={0.2 + gi * 0.1 + si * 0.08}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Also familiar with */}
        <motion.div
          variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0.7}
          className="mt-14 glass rounded-2xl p-8 border border-border"
        >
          <p className="text-muted text-xs font-mono tracking-widest uppercase mb-5">Also Familiar With</p>
          <div className="flex flex-wrap gap-3">
            {['PostgreSQL', 'MySQL', 'REST APIs', 'JSON', 'HTML5', 'CSS3', 'Linux', 'Postman', 'VS Code', 'IntelliJ'].map((tech) => (
              <motion.span
                key={tech}
                className="px-3.5 py-1.5 rounded-lg glass border border-border text-muted text-xs font-mono hover:text-em hover:border-em/30 transition-all duration-200 cursor-default"
                whileHover={{ scale: 1.06, y: -1 }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
