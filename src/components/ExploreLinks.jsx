import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const BASE = import.meta.env.BASE_URL

const banners = [
  {
    to: '/projects',
    title: 'Projects',
    copy: 'Full stack apps, desktop tools, games and hardware builds I have shipped end to end.',
    cta: 'View Projects',
    image: `${BASE}banners/banner-projects.jpg`,
    align: 'center',
  },
  {
    to: '/certificates',
    title: 'Certificates',
    copy: 'Licenses and awards from Google, Coursera, LinkedIn Learning, DigiSkills and more.',
    cta: 'View Certificates',
    image: `${BASE}banners/banner-certificates.jpg`,
    align: 'start',
  },
]

export default function ExploreLinks() {
  return (
    <section id="explore" className="relative z-10 scroll-mt-20 py-14 sm:scroll-mt-24 sm:py-16 md:py-20">
      <div className="site-shell mb-8 max-w-none sm:mb-10">
        <div className="max-w-2xl">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            Explore further
          </span>
          <h2 className="heading-xl mt-5 text-[2.1rem] sm:text-4xl md:text-5xl">
            Dig into the details
          </h2>
          <span className="gold-rule" aria-hidden />
          <p className="mt-3 text-base text-[var(--color-ink-soft)] sm:text-lg">
            Browse the full projects gallery or certificate archive.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2">
        {banners.map((banner, i) => (
          <motion.div
            key={banner.to}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="h-full"
          >
            <Link
              to={banner.to}
              className="explore-photo-banner group"
              style={{ backgroundImage: `url(${banner.image})` }}
            >
              <div
                className={`explore-photo-banner__content ${
                  banner.align === 'center'
                    ? 'items-center text-center'
                    : 'items-start text-left'
                }`}
              >
                <h3 className="explore-photo-banner__title">{banner.title}</h3>
                <p className="explore-photo-banner__copy">{banner.copy}</p>
                <span className="explore-photo-banner__btn">{banner.cta}</span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
