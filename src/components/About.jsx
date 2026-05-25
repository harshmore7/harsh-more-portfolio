import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { fadeUp, staggerContainer, staggerItem } from '../animations'
import { Code2, GraduationCap, Flame, Trophy, Film, Tv2, Dribbble } from 'lucide-react'

function AnimatedNumber({ target, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target, duration])

  return <span ref={ref}>{count}{suffix}</span>
}

const stats = [
  { icon: Flame,   label: 'LeetCode Problems', value: 180, suffix: '+',  color: 'em', desc: 'Daily grinding'         },
  { icon: Code2,   label: 'Projects Built',    value: 12,  suffix: '+',  color: 'eb', desc: 'Full-stack & more'      },
  { icon: Trophy,  label: 'GitHub Commits',    value: 500, suffix: '+',  color: 'em', desc: 'This year'              },
  { icon: GraduationCap, label: 'Semesters In', value: 4, suffix: '/4',  color: 'eb', desc: 'M.Sc. Computer Science' },
]

const interests = [
  { icon: Film,      label: 'Cinema',   desc: 'Nolan, Villeneuve, Fincher'         },
  { icon: Tv2,       label: 'Anime',    desc: 'Attack on Titan, Jujutsu Kaisen'   },
  { icon: Dribbble,     label: 'Football', desc: 'Following the beautiful game'       },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" ref={ref} className="py-28 px-6 relative overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute top-0 right-0 w-80 h-80 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at top right, rgba(56,189,248,0.05) 0%, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto">

        {/* Section label */}
        <motion.div
          variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0}
          className="flex items-center gap-3 mb-4"
        >
          <span className="font-mono text-em text-sm tracking-widest">01 /</span>
          <span className="h-px flex-1 max-w-16 bg-border" />
        </motion.div>

        <motion.h2
          variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0.1}
          className="font-display font-bold text-4xl md:text-5xl text-bright mb-16"
        >
          About Me
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left — Bio */}
          <div>
            <motion.div
              variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0.2}
              className="glass rounded-2xl p-8 glow-border-em mb-8"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 rounded-xl bg-em-glow border border-em/20 shrink-0">
                  <GraduationCap className="text-em" size={22} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-bright text-lg mb-1">M.Sc. Computer Science</h3>
                  <p className="text-muted text-sm font-mono">S. P. College, Pune · 2023 – Present</p>
                </div>
              </div>
              <p className="text-soft leading-relaxed text-sm">
                Pursuing a Master's in CS while simultaneously building production-grade software.
                My academic foundation sharpens the theory behind every line of code I write — from
                algorithm design to distributed systems.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0.3}
              className="glass rounded-2xl p-8 border border-border"
            >
              <p className="text-soft leading-relaxed mb-6 text-sm">
                I'm a passionate builder obsessed with clean architecture, performance, and developer
                experience. My days revolve around solving hard problems — whether that's cracking a
                LeetCode medium at 7am, designing RESTful APIs in Django, or architecting microservices
                with Spring Boot.
              </p>
              <p className="text-soft leading-relaxed text-sm">
                When I'm not coding, you'll find me dissecting a Villeneuve film, deep in an anime
                arc, or watching football — all fueling the kind of creative, pattern-based thinking
                that makes me a better engineer.
              </p>
            </motion.div>

            {/* Interests */}
            <motion.div
              variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0.4}
              className="mt-6"
            >
              <p className="text-muted text-xs font-mono tracking-widest uppercase mb-4">Beyond Code</p>
              <div className="flex gap-3 flex-wrap">
                {interests.map(({ icon: Icon, label, desc }) => (
                  <motion.div
                    key={label}
                    className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl glass border border-border hover:border-em/30 transition-all duration-300 cursor-default group"
                    whileHover={{ y: -2, scale: 1.03 }}
                  >
                    <Icon size={15} className="text-muted group-hover:text-em transition-colors duration-200" />
                    <div>
                      <span className="text-soft text-xs font-medium block">{label}</span>
                      <span className="text-muted text-[10px] font-mono hidden group-hover:block">{desc}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right — Stats */}
          <div>
            {/* LeetCode streak badge — hero element */}
            <motion.div
              variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0.25}
              className="glass rounded-2xl p-8 glow-border-em mb-6 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-40 h-40 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at top right, rgba(0,255,136,0.1) 0%, transparent 60%)' }}
              />
              <div className="relative">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-muted text-xs font-mono tracking-widest uppercase mb-1">Daily Ritual</p>
                    <h3 className="font-display font-bold text-bright text-xl">LeetCode Streak</h3>
                  </div>
                  <div className="p-3 rounded-xl bg-em-glow border border-em/30">
                    <Flame className="text-em" size={24} />
                  </div>
                </div>

                {/* Streak bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs font-mono text-muted mb-2">
                    <span>Weekly activity</span>
                    <span className="text-em">7/7 days</span>
                  </div>
                  <div className="flex gap-1.5">
                    {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((day, i) => (
                      <motion.div
                        key={day}
                        className="flex-1 rounded-md"
                        
                        initial={{ scaleY: 0, backgroundColor: 'rgba(0,255,136,0.15)' }}
                        animate={inView ? {
                          scaleY: 1,
                          backgroundColor: 'rgba(0,255,136,0.6)',
                        } : {}}
                        transition={{ delay: 0.5 + i * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        style={{ originY: 1 }}
                      />
                    ))}
                  </div>
                  <div className="flex gap-1.5 mt-1">
                    {['M','T','W','T','F','S','S'].map((d, i) => (
                      <span key={i} className="flex-1 text-center text-[9px] font-mono text-muted">{d}</span>
                    ))}
                  </div>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="font-display font-bold text-5xl text-gradient-em">
                    <AnimatedNumber target={180} suffix="+" />
                  </span>
                  <span className="text-muted text-sm font-body">problems solved</span>
                </div>
              </div>
            </motion.div>

            {/* Stat grid */}
            <motion.div
              variants={staggerContainer} initial="hidden" animate={inView ? 'visible' : 'hidden'}
              className="grid grid-cols-2 gap-4"
            >
              {stats.slice(1).map(({ icon: Icon, label, value, suffix, color, desc }) => (
                <motion.div
                  key={label}
                  variants={staggerItem}
                  className={`glass rounded-xl p-5 border border-border hover:${color === 'em' ? 'glow-border-em' : 'glow-border-eb'} transition-all duration-300 group cursor-default`}
                  whileHover={{ y: -3, scale: 1.02 }}
                >
                  <div className={`p-2 rounded-lg inline-block mb-3 ${color === 'em' ? 'bg-em-glow' : 'bg-eb-glow'} border ${color === 'em' ? 'border-em/20' : 'border-eb/20'}`}>
                    <Icon size={16} className={color === 'em' ? 'text-em' : 'text-eb'} />
                  </div>
                  <div className={`font-display font-bold text-3xl mb-0.5 ${color === 'em' ? 'text-em' : 'text-eb'}`}>
                    <AnimatedNumber target={value} suffix={suffix} />
                  </div>
                  <p className="text-bright text-xs font-medium mb-0.5">{label}</p>
                  <p className="text-muted text-[10px] font-mono">{desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
