import { useState } from 'react'
import { faq } from '../data/faq'

export default function FAQ({ onBooking }) {
  const [open, setOpen] = useState(null)

  return (
    <section id="faq" className="py-20 lg:py-28 bg-cream-2" aria-labelledby="faq-title">
      <div className="wrap">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 lg:mb-14">
          <div>
            <span className="label-accent mb-5">Вопросы и ответы</span>
            <h2 id="faq-title" className="serif text-h2 text-dark mt-4">
              Часто спрашивают
            </h2>
          </div>
          <p className="text-[14px] text-dark-3 max-w-xs md:text-right leading-relaxed">
            Не нашли ответ — позвоните или напишите.<br />Ответим без шаблонов.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 gap-3">
          {faq.map((item, i) => {
            const isOpen = open === item.id
            return (
              <button
                key={item.id}
                onClick={() => setOpen(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                className={`group text-left rounded-2xl border p-6 lg:p-7
                            transition-all duration-300
                            ${isOpen
                              ? 'bg-accent border-accent col-span-1'
                              : 'bg-cream border-cream-3 hover:border-accent/40 hover:shadow-card'
                            }`}
              >
                {/* Top row */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <span className={`font-mono text-[11px] tracking-widest transition-colors duration-200
                    ${isOpen ? 'text-cream/50' : 'text-dark-4'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={`w-7 h-7 rounded-full border flex items-center justify-center flex-shrink-0
                                    transition-all duration-200
                                    ${isOpen
                                      ? 'border-cream/30 text-cream'
                                      : 'border-cream-3 text-dark-3 group-hover:border-accent group-hover:text-accent'
                                    }`}>
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path
                        d={isOpen ? 'M2 5h6' : 'M5 2v6M2 5h6'}
                        stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </div>

                {/* Question */}
                <h3 className={`serif text-[19px] lg:text-[21px] leading-snug transition-colors duration-200
                  ${isOpen ? 'text-cream' : 'text-dark'}`}>
                  {item.question}
                </h3>

                {/* Answer */}
                {isOpen && (
                  <p className="text-[14px] text-cream/75 leading-[1.75] mt-4 border-t border-cream/20 pt-4">
                    {item.answer}
                  </p>
                )}
              </button>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <a href="tel:+79120505066" className="btn-outline flex-1 justify-center">
            +7 912 050-50-66
          </a>
          <a href="https://wa.me/79120505066" target="_blank" rel="noopener noreferrer"
            className="btn-outline flex-1 justify-center">
            WhatsApp
          </a>
          <button onClick={onBooking} className="btn-dark flex-1">
            Записаться онлайн
          </button>
        </div>

      </div>
    </section>
  )
}
