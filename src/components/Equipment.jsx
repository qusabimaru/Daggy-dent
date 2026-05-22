import { useState } from 'react'

const items = [
  {
    id: 1,
    name: 'Primescan AC',
    category: 'Интраоральный сканер · Dentsply Sirona',
    image: '/tech/Интраоральный сканер Primescan AC.png',
    description: 'Создаёт точную 3D-модель зубного ряда за 2–3 минуты — без слепков и дискомфорта. Точность до 5 мкм обеспечивает идеальную посадку коронок, виниров и протезов с первого раза.',
    features: ['Без слепков', 'Точность 5 мкм', '3D за 2–3 мин'],
  },
  {
    id: 2,
    name: 'Stomadent TU A 100',
    category: 'Стоматологическая установка · Stomadent',
    image: '/tech/Stomadent TU A 100 - мобильная стоматологическая установка.png',
    description: 'Мобильная установка с эргономичным дизайном и полным набором инструментов. Обеспечивает комфортное положение пациента и удобную работу врача на каждом этапе лечения.',
    features: ['Эргономика', 'Тихая работа', 'Встроенная подсветка'],
  },
  {
    id: 3,
    name: 'Aspi-Jet 6',
    category: 'Система аспирации · Cattani',
    image: '/tech/Aspi-Jet 6 - автономный аспиратор с резервуаром на 4 литра.png',
    description: 'Автономный аспиратор с резервуаром 4 литра. Эффективно удаляет жидкость и аэрозоли в процессе лечения, поддерживая чистоту рабочего поля и безопасность пациента.',
    features: ['Резервуар 4 л', 'Автономная работа', 'Тихий мотор'],
  },
]

export default function Equipment() {
  const [active, setActive] = useState(0)

  const prev = () => setActive(p => (p - 1 + items.length) % items.length)
  const next = () => setActive(p => (p + 1) % items.length)

  const item = items[active]

  return (
    <section id="equipment" className="py-20 lg:py-28 bg-cream" aria-labelledby="eq-title">
      <div className="wrap">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <span className="label-accent mb-5">Технологии</span>
            <h2 id="eq-title" className="serif text-h2 text-dark mt-4">
              Современное оборудование
            </h2>
          </div>
          <p className="text-[14px] text-dark-3 max-w-xs md:text-right leading-relaxed">
            Техника ведущих мировых брендов — для точной диагностики и комфортного лечения.
          </p>
        </div>

        {/* Slide */}
        <div className="grid lg:grid-cols-[1fr_1fr] gap-8 lg:gap-12 items-center">

          {/* Photo — без рамки */}
          <div className="relative bg-white flex items-center justify-center min-h-[320px] lg:min-h-[420px] p-10 rounded-2xl">
            {items.map((it, i) => (
              <img
                key={it.id}
                src={it.image}
                alt={it.name}
                className={`max-h-[340px] max-w-full object-contain select-none
                            transition-all duration-500
                            ${active === i ? 'opacity-100 scale-100' : 'opacity-0 scale-95 absolute pointer-events-none'}`}
                draggable={false}
                loading="lazy"
              />
            ))}

            {/* Counter */}
            <div className="absolute bottom-5 left-5 font-mono text-[11px] text-dark-4 tracking-widest">
              {String(active + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </div>
          </div>

          {/* Info — карточка */}
          <div className="flex flex-col justify-between p-8 lg:p-10 bg-cream rounded-2xl shadow-lift border border-cream-3">
            <div>
              {/* Category */}
              <p className="text-[12px] font-semibold uppercase tracking-[.14em] text-accent mb-4">
                {item.category}
              </p>

              {/* Name */}
              <h3 className="serif text-[28px] lg:text-[34px] text-dark leading-snug mb-6">
                {item.name}
              </h3>

              {/* Divider */}
              <div className="h-px bg-cream-3 mb-6" />

              {/* Description */}
              <p className="text-[14px] text-dark-2 leading-[1.8]">
                {item.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-2 mt-6">
                {item.features.map((f, i) => (
                  <span key={i}
                    className="text-[12px] text-dark-2 border border-cream-3
                               px-3 py-1.5 rounded-full bg-cream-2">
                    {f}
                  </span>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-3 mt-10">
              <button
                onClick={prev}
                className="w-11 h-11 rounded-full border border-cream-3 flex items-center justify-center
                           text-dark hover:border-dark hover:bg-cream-2 transition-all duration-200"
                aria-label="Предыдущее"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button
                onClick={next}
                className="w-11 h-11 rounded-full border border-cream-3 flex items-center justify-center
                           text-dark hover:border-dark hover:bg-cream-2 transition-all duration-200"
                aria-label="Следующее"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M5 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              {/* Dots */}
              <div className="flex gap-2 ml-2">
                {items.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`rounded-full transition-all duration-300
                      ${active === i ? 'w-6 h-2.5 bg-accent' : 'w-2.5 h-2.5 bg-cream-3 hover:bg-accent/40'}`}
                    aria-label={`Слайд ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
