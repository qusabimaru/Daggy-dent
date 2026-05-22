import { useState, useEffect, useRef } from 'react'
import { doctors } from '../data/doctors'

const AUTO_INTERVAL = 4000

export default function Doctors({ onBooking }) {
  const [active, setActive] = useState(0)
  const timerRef = useRef(null)

  const startTimer = () => {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setActive(p => (p + 1) % doctors.length)
    }, AUTO_INTERVAL)
  }

  useEffect(() => {
    startTimer()
    return () => clearInterval(timerRef.current)
  }, [])

  const go = (i) => {
    setActive(i)
    startTimer()
  }

  const prev = () => go((active - 1 + doctors.length) % doctors.length)
  const next = () => go((active + 1) % doctors.length)

  const doc = doctors[active]

  return (
    <section id="doctors" className="py-20 lg:py-28 bg-cream overflow-hidden" aria-labelledby="doc-title">
      <div className="wrap">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 lg:mb-16">
          <div>
            <span className="label-accent mb-5">Специалисты</span>
            <h2 id="doc-title" className="serif text-h2 text-dark mt-4">
              Наши врачи
            </h2>
          </div>
          <p className="text-[14px] text-dark-3 max-w-sm md:text-right leading-relaxed">
            Небольшая команда — осознанный выбор.<br />
            Ваш врач знает вашу историю.
          </p>
        </div>

        {/* Slider */}
        <div className="grid lg:grid-cols-[1fr_1fr] gap-8 lg:gap-16 items-center">

          {/* Photo */}
          <div className="relative aspect-[3/4] max-h-[560px] rounded-2xl overflow-hidden bg-cream-2">
            {doctors.map((d, i) => (
              <img
                key={d.id}
                src={d.photo}
                alt={d.name}
                className={`absolute inset-0 w-full h-full object-cover object-top
                            transition-opacity duration-500
                            ${active === i ? 'opacity-100' : 'opacity-0'}`}
                onError={e => { e.currentTarget.style.display = 'none' }}
              />
            ))}

            {/* Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />

            {/* Years badge */}
            <div className="absolute bottom-5 left-5">
              <span className="text-[12px] font-semibold text-cream bg-accent px-4 py-2 rounded-full">
                {doc.years} лет практики
              </span>
            </div>

            {/* Nav arrows */}
            <div className="absolute bottom-5 right-5 flex gap-2">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full bg-cream/20 backdrop-blur-sm border border-cream/30
                           flex items-center justify-center text-cream hover:bg-cream/30 transition-colors"
                aria-label="Предыдущий врач"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full bg-cream/20 backdrop-blur-sm border border-cream/30
                           flex items-center justify-center text-cream hover:bg-cream/30 transition-colors"
                aria-label="Следующий врач"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M5 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col gap-6">

            {/* Dots + counter */}
            <div className="flex items-center gap-4">
              <div className="flex gap-2">
                {doctors.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => go(i)}
                    className={`rounded-full transition-all duration-300
                      ${active === i ? 'w-7 h-2.5 bg-accent' : 'w-2.5 h-2.5 bg-cream-3 hover:bg-accent/40'}`}
                    aria-label={`Врач ${i + 1}`}
                  />
                ))}
              </div>
              <span className="text-[12px] font-mono text-dark-3">
                {String(active + 1).padStart(2, '0')} / {String(doctors.length).padStart(2, '0')}
              </span>
            </div>

            {/* Name & role */}
            <div>
              <h3 className="serif text-[32px] lg:text-[38px] text-dark leading-snug">
                {doc.name}
              </h3>
              <p className="text-[12px] font-semibold uppercase tracking-[.12em] text-accent mt-2">
                {doc.role}
              </p>
            </div>

            {/* Divider */}
            <div className="h-px bg-cream-3 w-16" />

            {/* Bio */}
            <p className="text-[15px] text-dark-2 leading-[1.75]">{doc.bio}</p>

            {/* Education */}
            <p className="text-[13px] text-dark-3 leading-relaxed">{doc.education}</p>

            {/* CTA */}
            <button
              onClick={onBooking}
              className="btn-dark self-start"
              aria-label={`Записаться к ${doc.name}`}
            >
              Записаться к врачу
            </button>

          </div>
        </div>
      </div>
    </section>
  )
}
