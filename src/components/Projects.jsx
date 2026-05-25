import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { fadeUp } from '../animations'
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react'

const projects = [
  {
    id:     1,
    emoji:  '🏋️',
    title:  'Kaizen DSA Problems Tracker',
    tagline: 'Visualize growth. Enforce consistency.',
    description:
      'A discipline-first tracker built around the Kaizen philosophy — small, daily improvement. Maps LeetCode progress with topic-level breakdowns, streak visualization, and difficulty distribution. Designed to make consistency measurable and motivating.',
    highlights: ['Progress heatmap', 'Topic-wise analytics', 'Difficulty breakdown', 'Streak tracking'],
    tech: ['React', 'JavaScript', 'CSS', 'Local Storage'],
    github: 'https://github.com/harshmore7/kaizen-dsa-problems-tracker',
    live:   null,
    accent: 'em',
    featured: true,
  },
  {
    id:     2,
    emoji:  '📝',
    title:  'Full-Stack Quiz Application',
    tagline: 'Assessment engine with production-grade architecture.',
    description:
      'End-to-end quiz platform built with Django & Django REST Framework. Features JWT authentication, per-user exam sessions with countdown timers, auto-scoring, and detailed performance metrics. Clean separation of concerns between API and client layers.',
    highlights: ['JWT Authentication', 'Live countdown timers', 'Performance metrics', 'Admin dashboard'],
    tech: ['Django', 'Python', 'JavaScript', 'PostgreSQL', 'REST API'],
    github: 'https://github.com/harshmore7/Quiz-Application-Django',
    live:   null,
    accent: 'eb',
    featured: true,
  },
  {
    id:     3,
    emoji:  '🏫',
    title:  'Student Management System',
    tagline: 'Robust CRUD with clean data flow.',
    description:
      'A full-featured student administration portal with complete CRUD operations, role-based access control, and relational data modeling. Architected with a clear MVC pattern for maintainability — handles enrollment, grades, attendance, and reporting under one roof.',
    highlights: ['Role-based access', 'CRUD architecture', 'Relational models', 'Report generation'],
    tech: ['Django', 'Python', 'SQLite', 'Bootstrap', 'HTML/CSS'],
    github: 'https://github.com/harshmore7/student_management_system',
    live:   null,
    accent: 'em',
    featured: false,
  },
]

function TechBadge({ name, accent }) {
  return (
    <span className={`inline-flex px-2.5 py-1 rounded-md text-[10px] font-mono font-medium border transition-all duration-200
      ${accent === 'em'
        ? 'bg-em-glow border-em/25 text-em'
        : 'bg-eb-glow border-eb/25 text-eb'
      }`}
    >
      {name}
    </span>
  )
}

function ProjectCard({ project, index, inView }) {
  const { emoji, title, tagline, description, highlights, tech, github, live, accent, featured } = project

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className={`relative glass rounded-2xl overflow-hidden border border-border transition-all duration-500 group
        hover:${accent === 'em' ? 'border-em/30' : 'border-eb/30'}
        hover:shadow-${accent === 'em' ? 'em' : 'eb'}
        ${featured ? '' : ''}
      `}
      whileHover={{ y: -6, scale: 1.01 }}
    >
      {/* Top accent bar */}
      <div className={`h-px w-full ${accent === 'em' ? 'bg-gradient-to-r from-em/60 via-em/20 to-transparent' : 'bg-gradient-to-r from-eb/60 via-eb/20 to-transparent'}`} />

      {/* Glow overlay on hover */}
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none
        ${accent === 'em' ? 'bg-glow-em' : 'bg-glow-eb'}`}
        style={{ background: accent === 'em' ? 'radial-gradient(ellipse at top left, rgba(0,255,136,0.06) 0%, transparent 60%)' : 'radial-gradient(ellipse at top left, rgba(56,189,248,0.06) 0%, transparent 60%)' }}
      />

      <div className="relative p-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{emoji}</span>
            <div>
              {featured && (
                <span className={`inline-block text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded mb-1
                  ${accent === 'em' ? 'text-em bg-em-glow border border-em/25' : 'text-eb bg-eb-glow border border-eb/25'}`}
                >
                  Featured
                </span>
              )}
              <h3 className="font-display font-bold text-bright text-xl leading-tight">
                {title}
              </h3>
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-2 shrink-0 ml-4">
            <motion.a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg glass border border-border hover:border-em/40 text-muted hover:text-em transition-all duration-200"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="GitHub"
            >
              <Github size={15} />
            </motion.a>
            {live && (
              <motion.a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg glass border border-border hover:border-eb/40 text-muted hover:text-eb transition-all duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Live demo"
              >
                <ExternalLink size={15} />
              </motion.a>
            )}
          </div>
        </div>

        {/* Tagline */}
        <p className={`font-mono text-xs mb-3 ${accent === 'em' ? 'text-em' : 'text-eb'}`}>
          {tagline}
        </p>

        {/* Description */}
        <p className="text-soft text-sm leading-relaxed mb-6 font-body">
          {description}
        </p>

        {/* Highlights */}
        <div className="mb-6">
          <p className="text-muted text-[10px] font-mono tracking-widest uppercase mb-2">Key Features</p>
          <ul className="grid grid-cols-2 gap-1.5">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-xs text-soft font-body">
                <span className={`w-1 h-1 rounded-full shrink-0 ${accent === 'em' ? 'bg-em' : 'bg-eb'}`} />
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tech.map((t) => <TechBadge key={t} name={t} accent={accent} />)}
        </div>

        {/* CTA */}
        <motion.a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 text-xs font-mono font-medium transition-all duration-200
            ${accent === 'em' ? 'text-em hover:text-em-dim' : 'text-eb hover:text-eb-dim'}`}
          whileHover={{ x: 4 }}
        >
          View on GitHub
          <ArrowUpRight size={13} />
        </motion.a>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" ref={ref} className="py-28 px-6 relative overflow-hidden">
      {/* BG accent */}
      <div className="absolute top-1/2 right-0 w-80 h-80 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at right, rgba(0,255,136,0.04) 0%, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Label */}
        <motion.div
          variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0}
          className="flex items-center gap-3 mb-4"
        >
          <span className="font-mono text-em text-sm tracking-widest">03 /</span>
          <span className="h-px flex-1 max-w-16 bg-border" />
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <motion.h2
              variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0.1}
              className="font-display font-bold text-4xl md:text-5xl text-bright mb-4"
            >
              Projects
            </motion.h2>
            <motion.p
              variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} custom={0.2}
              className="text-muted text-sm font-body max-w-md"
            >
              Real software. Real problems solved. Each project ships as a full, working product.
            </motion.p>
          </div>
          <motion.a
            href="https://github.com/harshmore7"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass glow-border-em text-em text-sm font-mono transition-all duration-300 hover:bg-em-glow shrink-0"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.04, y: -2 }}
          >
            <Github size={15} />
            View All on GitHub
          </motion.a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
