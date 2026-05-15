import { useState } from 'react'
import { serviceCategories } from '../data/services'

const fmt = p => p.toLocaleString('ru-RU') + ' ₽'

function PriceCell({ item }) {
  if (item.label) return <span className="text-[14px] font-medium text-dark whitespace-nowrap">{item.label}</span>
  if (item.price === null) return <span className="text-[14px] font-medium text-accent">Бесплатно</span>
  return (
    <span className="text-[14px] font-medium text-dark whitespace-nowrap">
      {item.unit === 'от' && <span className="text-[11px] text-dark-4 font-normal mr-1">от</span>}
      {fmt(item.price)}
    </span>
  )
}

export default function Services({ onBooking }) {
  const [openId, setOpenId] = useState(null)

  const toggle = (id) => setOpenId(prev => prev === id ? null : id)

  return (
    <section id="services" className="py-20 lg:py-28 bg-cream-2" aria-labelledby="srv-title">
      <div className="wrap">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 lg:mb-14">
          <div>
            <span className="label-accent mb-5">Направления</span>
            <h2 id="srv-title" className="serif text-h2 text-dark mt-4">
              Услуги клиники
            </h2>
          </div>
          <p className="text-[14px] text-dark-3 max-w-xs md:text-right leading-relaxed">
            Полный цикл стоматологической помощи — от профилактики до протезирования
          </p>
        </div>

        {/* Categories */}
        <div className="border-t border-cream-3">
          {serviceCategories.map((cat, i) => {
            const isOpen = openId === cat.id
            return (
              <div key={cat.id} className="border-b border-cream-3">

                {/* Category row */}
                <button
                  onClick={() => toggle(cat.id)}
                  aria-expanded={isOpen}
                  className="w-full group flex items-center gap-6 lg:gap-10 py-5 lg:py-6 text-left"
                >
                  <span className="font-mono text-[11px] tracking-widest text-dark-4 flex-shrink-0 w-6 hidden lg:block">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <div className="flex-1 min-w-0">
                    <span className={`serif text-[20px] lg:text-[24px] leading-snug transition-colors duration-150
                      ${isOpen ? 'text-accent' : 'text-dark group-hover:text-accent'}`}>
                      {cat.title}
                    </span>
                    <span className={`block text-[13px] mt-0.5 transition-colors duration-150
                      ${isOpen ? 'text-accent/70' : 'text-dark-3'}`}>
                      {cat.short}
                    </span>
                  </div>

                  <span className="text-[12px] text-dark-4 flex-shrink-0 hidden sm:block">
                    {cat.items.length} услуг
                  </span>

                  <span className={`flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center
                    transition-colors duration-150
                    ${isOpen
                      ? 'border-accent bg-accent text-cream'
                      : 'border-cream-3 text-dark-3 group-hover:border-dark-3'}`}>
                    {isOpen ? (
                      <svg width="10" height="2" viewBox="0 0 10 2" fill="none">
                        <path d="M1 1h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                      </svg>
                    ) : (
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M5 1v8M1 5h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                      </svg>
                    )}
                  </span>
                </button>

                {/* Services list */}
                {isOpen && (
                  <div className="pb-6 lg:pl-16">
                    {cat.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-4 py-3.5 border-b border-cream-3
                                   group/row"
                      >
                        <span className="text-[14px] text-dark-2 leading-snug">{item.name}</span>
                        <PriceCell item={item} />
                      </div>
                    ))}
                    <div className="flex items-center justify-between gap-4 pt-5">
                      <p className="text-[12px] text-dark-4">Точная стоимость — после осмотра</p>
                      <button onClick={onBooking} className="btn-dark h-9 px-5 text-[12px] flex-shrink-0">
                        Записаться
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Bottom banner */}
        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center
                        justify-between gap-4 p-6 lg:p-8 bg-cream border border-cream-3">
          <div>
            <p className="text-[15px] font-medium text-dark">Не нашли нужную услугу?</p>
            <p className="text-[13px] text-dark-3 mt-1">Позвоните — расскажем или направим к нужному специалисту.</p>
          </div>
          <a href="tel:+79120505066" className="btn-outline flex-shrink-0">
            +7 912 050-50-66
          </a>
        </div>

      </div>
    </section>
  )
}
