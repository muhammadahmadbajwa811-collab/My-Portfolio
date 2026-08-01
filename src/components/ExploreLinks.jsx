import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Section from './ui/Section'

const cards = [
  {
    to: '/projects',
    eyebrow: 'Launches',
    title: 'Projects',
    copy: 'Full stack apps, desktop tools, games and hardware builds I have shipped.',
    accent: '#c084fc',
  },
  {
    to: '/certificates',
    eyebrow: 'Credentials',
    title: 'Certificates',
    copy: 'Licenses and awards from Google, Coursera, LinkedIn Learning, DigiSkills and more.',
    accent: '#7dd3fc',
  },
]

export default function ExploreLinks() {
  return (
    <Section id="explore" className="!py-14 sm:!py-16 md:!py-20">
      <div className="mb-8 max-w-2xl sm:mb-10">
        <span className="glass inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] tracking-[0.18em] text-fuchsia-200 uppercase sm:px-4 sm:text-[11px]">
          <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-300" />
          Explore further
        </span>
        <h2 className="mt-4 text-[1.75rem] font-bold tracking-tight sm:text-4xl">
          Dig into the <span className="text-gradient">details</span>
        </h2>
        <p className="mt-3 text-[15px] text-slate-400 sm:text-base">
          Projects and certificates live on their own pages so the home experience stays fast.
        </p>
      </div>

      <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
        {cards.map((card, index) => (
          <motion.div
            key={card.to}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
          >
            <Link
              to={card.to}
              className="glass group flex h-full flex-col rounded-3xl p-6 transition hover:-translate-y-0.5 sm:p-8"
              style={{
                boxShadow: `0 0 0 1px ${card.accent}22`,
              }}
            >
              <span
                className="font-mono text-[11px] tracking-[0.2em] uppercase"
                style={{ color: card.accent }}
              >
                {card.eyebrow}
              </span>
              <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">{card.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{card.copy}</p>
              <span
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold transition group-hover:gap-3"
                style={{ color: card.accent }}
              >
                Open page <span aria-hidden>&rarr;</span>
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
