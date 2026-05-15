import { useState } from 'react'
import { faq } from '../data/faq'

export default function FAQ({ onBooking }) {
  const [open, setOpen] = useState(null)

  return (
    <section id="faq" className="py-20 lg:py-28 bg-cream" aria-labelledby="faq-title">
      <div className="wrap">

        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14 lg:mb-16">
          <div>
            <span className="label-accent mb-5">Вопросы и ответы</span>
            <h2 id="faq-title" className="serif text-h2 text-dark mt-4">
              Часто спрашивают
            </h2>
          </div>
          <span className="text-[12px] text-dark-4 tracking-widest font-mono">
            {String(faq.length).padStart(2, '0')} вопросов
          </span>
        </div>

        {/* FAQ items */}
        <div className="divide-y divide-cream-3 border-y border-cream-3">
          {faq.map((item, i) => {
            const isOpen = open === item.id
            return (
              <div key={item.id}>
                <button
                  onClick={() => setOpen(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full group flex items-start gap-6 lg:gap-10 py-6 lg:py-7 text-left"
                >
                  {/* Number */}
                  <span className="font-mono text-[11px] tracking-widest text-dark-4 pt-1 flex-shrink-0 w-6">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  {/* Question */}
                  <span
                    className={`flex-1 serif text-[20px] lg:text-[24px] leading-snug transition-colors duration-150
                      ${isOpen ? 'text-accent' : 'text-dark group-hover:text-accent'}`}
                  >
                    {item.question}
                  </span>

                  {/* Icon */}
                  <span
                    className={`flex-shrink-0 mt-1 w-8 h-8 rounded-full border flex items-center justify-center transition-colors duration-150
                      ${isOpen
                        ? 'border-accent bg-accent text-cream'
                        : 'border-cream-3 text-dark-3 group-hover:border-dark-3'
                      }`}
                  >
                    {isOpen ? (
                      <svg width="10" height="2" viewBox="0 0 10 2" fill="none">
                        <path d="M1 1h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                      </svg>
                    ) : (
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M5 1v8M1 5h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                      </svg>
                    )}
                  </span>
                </button>

                {/* Answer */}
                {isOpen && (
                  <div className="pl-12 lg:pl-16 pb-7 pr-14">
                    <p className="text-[15px] text-dark-2 leading-[1.75] max-w-2xl">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 lg:mt-14 flex flex-col sm:flex-row gap-3">
          <a
            href="tel:+79120505066"
            className="btn-outline flex-1 justify-center"
          >
            +7 912 050-50-66
          </a>

          <a
            href="https://wa.me/79120505066"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline flex-1 justify-center"
          >
            WhatsApp
          </a>

          <button
            onClick={onBooking}
            className="btn-dark flex-1"
          >
            Записаться онлайн
          </button>
        </div>

      </div>
    </section>
  )
}
