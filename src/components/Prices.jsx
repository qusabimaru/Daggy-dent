import { useState } from 'react'
import { priceCategories } from '../data/prices'

const fmt = p => p.toLocaleString('ru-RU') + ' ₽'

function PriceCell({ item }) {
  if (item.label) return (
    <span className="text-[14px] font-medium text-dark whitespace-nowrap">{item.label}</span>
  )
  if (item.price === null) return (
    <span className="text-[14px] font-medium text-accent">Бесплатно</span>
  )
  return (
    <span className="text-[14px] font-medium text-dark whitespace-nowrap">
      {item.unit === 'от' && (
        <span className="text-[11px] text-dark-4 font-normal mr-1">от</span>
      )}
      {fmt(item.price)}
    </span>
  )
}

export default function Prices({ onBooking }) {
  const [openId, setOpenId] = useState(null)
  const toggle = (id) => setOpenId(prev => prev === id ? null : id)

  return (
    <section id="prices" className="py-20 lg:py-28 bg-cream" aria-labelledby="price-title">
      <div className="wrap">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 lg:mb-14">
          <div>
            <span className="label-accent mb-5">Стоимость</span>
            <h2 id="price-title" className="serif text-h2 text-dark mt-4">
              Цены без сюрпризов
            </h2>
          </div>
          <p className="text-[13px] text-dark-3 max-w-xs md:text-right leading-relaxed">
            Перед лечением вы получаете точный план с фиксированной суммой.
            В процессе мы не меняем цены без согласования.
          </p>
        </div>

        {/* Accordion */}
        <div className="border-t border-cream-3">
          {priceCategories.map((cat, i) => {
            const isOpen = openId === cat.id
            return (
              <div key={cat.id} className="border-b border-cream-3">

                <button
                  onClick={() => toggle(cat.id)}
                  aria-expanded={isOpen}
                  className="w-full group flex items-center gap-6 lg:gap-10 py-5 lg:py-6 text-left"
                >
                  {/* Index */}
                  <span className="font-mono text-[11px] tracking-widest text-dark-4 flex-shrink-0 w-6 hidden lg:block">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  {/* Title */}
                  <span className={`flex-1 serif text-[20px] lg:text-[24px] leading-snug transition-colors duration-150
                    ${isOpen ? 'text-accent' : 'text-dark group-hover:text-accent'}`}>
                    {cat.title}
                  </span>

                  {/* Count */}
                  <span className="text-[12px] text-dark-4 flex-shrink-0 hidden sm:block">
                    {cat.items.length} позиций
                  </span>

                  {/* Icon */}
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

                {/* Items */}
                {isOpen && (
                  <div className="pb-6 lg:pl-16">
                    {cat.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-4 py-3.5 border-b border-cream-3"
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

        {/* Disclaimer */}
        <div className="mt-10 flex flex-col md:flex-row items-start md:items-center
                        justify-between gap-5 p-6 lg:p-8 bg-cream-2 border border-cream-3">
          <div>
            <p className="text-[14px] font-medium text-dark">Точная стоимость — после осмотра</p>
            <p className="text-[13px] text-dark-3 mt-1 leading-relaxed max-w-xl">
              Цены ориентировочные. На консультации врач составит план под вашу ситуацию
              и согласует итоговую сумму до начала лечения.
            </p>
          </div>
          <button onClick={onBooking} className="btn-dark flex-shrink-0">
            На консультацию
          </button>
        </div>

      </div>
    </section>
  )
}
