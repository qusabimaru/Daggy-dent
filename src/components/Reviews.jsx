import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { reviews } from '../data/reviews'

const YANDEX_REVIEWS_URL =
  'https://yandex.ru/maps/org/degi_dent/173338413889/reviews/?ll=60.527798%2C56.869921&z=14'

const Stars = ({ n }) => (
  <div className="flex gap-0.5" aria-label={`${n} из 5`}>
    {[1, 2, 3, 4, 5].map((s) => (
      <svg key={s} width="11" height="11" viewBox="0 0 12 12" fill="none">
        <path
          d="M6 1l1.4 3.5H11l-2.9 2.1 1.1 3.5L6 8.2 2.8 10.1l1.1-3.5L1 4.5h3.6L6 1z"
          fill={s <= n ? '#2B6B5E' : '#E2DDD4'}
        />
      </svg>
    ))}
  </div>
)

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isHovering, setIsHovering] = useState(false)

  const active = reviews[activeIndex]

  const next = () => setActiveIndex((p) => (p + 1) % reviews.length)

  return (
    <section id="reviews" className="py-20 lg:py-28 bg-cream" aria-labelledby="rev-title">
      <div className="wrap">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 lg:mb-20">
          <div>
            <span className="label-accent mb-5">Отзывы</span>
            <h2 id="rev-title" className="serif text-h2 text-dark mt-4">
              Что говорят пациенты
            </h2>
          </div>
          <div className="flex items-center gap-4 bg-cream-2 border border-cream-3 px-5 py-3.5">
            <div>
              <p className="serif text-[32px] text-dark leading-none">4.9</p>
              <p className="text-[10px] uppercase tracking-[.12em] text-dark-4 mt-1">из 5</p>
            </div>
            <div className="w-px h-8 bg-cream-3" />
            <div>
              <Stars n={5} />
              <p className="text-[11px] text-dark-3 mt-1.5">120+ отзывов</p>
            </div>
          </div>
        </div>

        {/* Split layout */}
        <div
          className="relative grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 lg:gap-16 items-center
                     cursor-pointer pb-20"
          onClick={next}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {/* Left: quote */}
          <div className="space-y-8">

            {/* Service tag */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active.service}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-dark-3"
              >
                <span className="w-8 h-px bg-dark-3/50" />
                {active.service}
              </motion.div>
            </AnimatePresence>

            {/* Quote */}
            <div className="relative overflow-hidden">
              <span
                className="serif text-[72px] text-accent/15 leading-none block mb-[-0.15em]"
                aria-hidden="true"
              >
                «
              </span>
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={active.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -40 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="serif text-[22px] md:text-[28px] lg:text-[32px] font-light
                             leading-[1.3] tracking-tight text-dark"
                >
                  {active.text}
                </motion.blockquote>
              </AnimatePresence>
            </div>

            {/* Author */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
                className="flex items-center gap-4"
              >
                <div className="w-10 h-px bg-dark/20" />
                <div>
                  <p className="text-[14px] font-medium text-dark">{active.name}</p>
                  <p className="text-[12px] text-dark-3 mt-0.5">{active.date}</p>
                </div>
                <div className="ml-2">
                  <Stars n={active.rating} />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Yandex link */}
            <div className="pt-2 flex items-center gap-6">
              <a
                href={YANDEX_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2 text-[13px] font-medium text-accent
                           hover:text-accent-2 transition-colors"
              >
                Все отзывы на Яндекс.Картах
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
                  <path
                    d="M1.5 9.5L9.5 1.5M5 1.5h4.5v4.5"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <span className="text-[12px] text-dark-4">Имена сокращены по просьбе пациентов</span>
            </div>
          </div>

          {/* Right: avatar card */}
          <div className="relative w-full lg:w-52 h-64 lg:h-72 hidden lg:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, filter: 'blur(16px)', scale: 1.05 }}
                animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                exit={{ opacity: 0, filter: 'blur(16px)', scale: 0.95 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                {/* Avatar placeholder with initials */}
                <div className="w-full h-full rounded-2xl overflow-hidden border border-cream-3
                                bg-cream-2 flex flex-col items-center justify-center gap-3 relative">
                  <div className="absolute inset-0 opacity-[0.06]"
                    style={{
                      backgroundImage: 'radial-gradient(circle at 1px 1px,#2B6B5E 1px,transparent 0)',
                      backgroundSize: '18px 18px',
                    }}
                    aria-hidden="true"
                  />
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center z-10">
                    <span className="serif text-[32px] text-accent leading-none">
                      {active.name.charAt(0)}
                    </span>
                  </div>
                  <div className="text-center z-10 px-4">
                    <p className="text-[13px] font-medium text-dark">{active.name}</p>
                    <p className="text-[11px] text-dark-3 mt-0.5">{active.service}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Hover hint */}
            <motion.div
              animate={{ opacity: isHovering ? 1 : 0, scale: isHovering ? 1 : 0.8 }}
              transition={{ duration: 0.2 }}
              className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-1.5
                         text-[11px] text-dark-3 whitespace-nowrap pointer-events-none"
            >
              <span>Следующий</span>
              <ArrowUpRight className="w-3 h-3" />
            </motion.div>
          </div>

          {/* Progress dots */}
          <div className="absolute -bottom-2 left-0 flex items-center gap-3">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={(e) => { e.stopPropagation(); setActiveIndex(index) }}
                className="relative p-1"
                aria-label={`Отзыв ${index + 1}`}
              >
                <span
                  className={`block w-2 h-2 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? 'bg-dark scale-100'
                      : 'bg-dark-3/30 scale-75 hover:bg-dark-3/50 hover:scale-100'
                  }`}
                />
                {index === activeIndex && (
                  <motion.span
                    layoutId="activeDot"
                    className="absolute inset-0 border border-dark/30 rounded-full"
                    transition={{ duration: 0.3 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
