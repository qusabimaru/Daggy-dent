import { useState } from 'react'
import { serviceCategories } from '../data/services'

const fmt = p => p.toLocaleString('ru-RU') + ' ₽'

function PriceCell({ item }) {
  if (item.label) return <span className="text-[14px] font-medium text-dark whitespace-nowrap">{item.label}</span>
  if (item.price === null) return <span className="text-[14px] font-medium text-accent">Бесплатно</span>
  return (
    <span className="text-[14px] font-medium text-dark whitespace-nowrap">
      {item.unit === 'от' && <span className="text-[11px] text-dark-3 font-normal mr-1">от</span>}
      {fmt(item.price)}
    </span>
  )
}

export default function Services({ onBooking }) {
  const [activeId, setActiveId] = useState(serviceCategories[0].id)
  const active = serviceCategories.find(c => c.id === activeId)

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
            Полный цикл стоматологической помощи —<br />от профилактики до протезирования
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-[380px_1fr] gap-3 lg:gap-6 items-start">

          {/* Left — category list */}
          <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0
                          -mx-5 px-5 lg:mx-0 lg:px-0"
            style={{ scrollbarWidth: 'none' }}>
            {serviceCategories.map((cat, i) => {
              const isActive = activeId === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveId(cat.id)}
                  className={`flex-shrink-0 lg:flex-shrink text-left rounded-2xl px-6 py-5
                    transition-all duration-200 group
                    ${isActive
                      ? 'bg-accent text-cream shadow-lift'
                      : 'bg-cream text-dark hover:bg-cream border border-cream-3 hover:border-accent/30'
                    }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className={`serif text-[18px] lg:text-[20px] leading-snug
                      ${isActive ? 'text-cream' : 'text-dark'}`}>
                      {cat.title}
                    </span>
                    <span className={`text-[11px] font-mono flex-shrink-0
                      ${isActive ? 'text-cream/60' : 'text-dark-3'}`}>
                      {String(cat.items.length).padStart(2, '0')}
                    </span>
                  </div>
                  <p className={`text-[12px] mt-1.5 leading-snug hidden lg:block
                    ${isActive ? 'text-cream/70' : 'text-dark-3'}`}>
                    {cat.short}
                  </p>
                </button>
              )
            })}
          </div>

          {/* Right — services list */}
          <div className="bg-cream rounded-2xl border border-cream-3 overflow-hidden">
            {/* Category header */}
            <div className="px-7 py-6 border-b border-cream-3 flex items-center justify-between gap-4">
              <div>
                <h3 className="serif text-[22px] text-dark">{active.title}</h3>
                <p className="text-[13px] text-dark-3 mt-0.5">{active.short}</p>
              </div>
              <span className="text-[11px] font-mono text-dark-3 flex-shrink-0">
                {active.items.length} позиций
              </span>
            </div>

            {/* Items */}
            <div className="divide-y divide-cream-3">
              {active.items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-4 px-7 py-4
                             hover:bg-cream-2 transition-colors duration-150"
                >
                  <span className="text-[14px] text-dark-2 leading-snug">{item.name}</span>
                  <PriceCell item={item} />
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="px-7 py-5 border-t border-cream-3 flex items-center justify-between gap-4 bg-cream-2">
              <p className="text-[12px] text-dark-3">Точная стоимость — после осмотра</p>
              <button onClick={onBooking} className="btn-dark h-9 px-5 text-[12px] flex-shrink-0">
                Записаться
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center
                        justify-between gap-4 p-6 lg:p-8 bg-cream rounded-2xl border border-cream-3">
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
