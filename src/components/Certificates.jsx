import { useState } from 'react'

const certs = [
  {
    title: 'Лицензия на медицинскую деятельность',
    issuer: 'Минздрав Свердловской области',
    year: '2024',
    image: '/license/Litsenziya-na-meditsinskuyu-deyatelnost.jpg',
  },
  {
    title: 'Свидетельство о регистрации',
    issuer: 'Роспотребнадзор',
    year: '2024',
    image: '/license/49e8b659effec492888adf828887.jpg',
  },
  {
    title: 'Сертификат специалиста',
    issuer: 'УГМУ · Дмитрий Соколов',
    year: '2023',
    image: '/license/Litsenziya-na-meditsinskuyu-deyatelnost.jpg',
  },
  {
    title: 'Сертификат специалиста',
    issuer: 'УГМУ · Елена Морозова',
    year: '2023',
    image: '/license/Litsenziya-na-meditsinskuyu-deyatelnost.jpg',
  },
  {
    title: 'Сертификат специалиста',
    issuer: 'УГМУ · Андрей Волков',
    year: '2023',
    image: '/license/Litsenziya-na-meditsinskuyu-deyatelnost.jpg',
  },
  {
    title: 'Повышение квалификации',
    issuer: 'Стоматологическая ассоциация России',
    year: '2024',
    image: '/license/Litsenziya-na-meditsinskuyu-deyatelnost.jpg',
  },
]

export default function Certificates() {
  const [active, setActive] = useState(0)
  const [lightbox, setLightbox] = useState(false)

  return (
    <section id="certificates" className="py-20 lg:py-28 bg-dark overflow-hidden" aria-labelledby="cert-title">
      <div className="wrap">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 lg:mb-14">
          <div>
            <span className="label text-cream/40 mb-5">Документы</span>
            <h2 id="cert-title" className="serif text-h2 text-cream mt-4">
              Работаем официально
            </h2>
          </div>
          <p className="text-[13px] text-cream/40 max-w-xs md:text-right leading-relaxed">
            Все документы в порядке.<br />Оригиналы — на ресепшене.
          </p>
        </div>

        {/* Split layout */}
        <div className="grid lg:grid-cols-[1fr_420px] gap-6 lg:gap-10 items-start">

          {/* Left — big preview */}
          <div
            className="relative flex items-center justify-center cursor-zoom-in group py-4"
            onClick={() => setLightbox(true)}
          >
            {certs.map((c, i) => (
              <img
                key={i}
                src={c.image}
                alt={c.title}
                className={`max-h-[480px] w-auto object-contain rounded-xl shadow-modal
                            transition-opacity duration-500 select-none
                            ${active === i ? 'opacity-100' : 'opacity-0 absolute'}`}
                draggable={false}
              />
            ))}

            {/* Zoom hint */}
          </div>

          {/* Right — list */}
          <div className="flex flex-col gap-1">
            {certs.map((c, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`group text-left flex items-center gap-4 px-5 py-4 rounded-xl
                            transition-all duration-200
                            ${active === i
                              ? 'bg-cream/10 border border-cream/15'
                              : 'border border-transparent hover:bg-cream/5'}`}
              >
                {/* Thumb */}
                <div className={`flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden border transition-colors duration-200
                  ${active === i ? 'border-accent' : 'border-cream/10'}`}>
                  <img
                    src={c.image}
                    alt={c.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <p className={`text-[14px] leading-snug truncate transition-colors duration-200
                    ${active === i ? 'text-cream' : 'text-cream/50 group-hover:text-cream/80'}`}>
                    {c.title}
                  </p>
                  <p className="text-[11px] text-cream/30 mt-0.5 truncate">{c.issuer}</p>
                </div>

                {/* Year */}
                <span className={`text-[11px] flex-shrink-0 transition-colors duration-200
                  ${active === i ? 'text-accent' : 'text-cream/25'}`}>
                  {c.year}
                </span>
              </button>
            ))}

            <p className="text-[11px] text-cream/20 mt-4 px-5">
              Полные реквизиты — по запросу на ресепшене.
            </p>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[200] bg-dark/95 flex items-center justify-center p-6"
          onClick={() => setLightbox(false)}
        >
          <button
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-cream/10 border border-cream/20
                       flex items-center justify-center text-cream hover:bg-cream/20 transition-colors"
            aria-label="Закрыть"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>

          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full
                       bg-cream/10 border border-cream/20 flex items-center justify-center
                       text-cream hover:bg-cream/20 transition-colors"
            onClick={e => { e.stopPropagation(); setActive(p => (p - 1 + certs.length) % certs.length) }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full
                       bg-cream/10 border border-cream/20 flex items-center justify-center
                       text-cream hover:bg-cream/20 transition-colors"
            onClick={e => { e.stopPropagation(); setActive(p => (p + 1) % certs.length) }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M5 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          <img
            src={certs[active].image}
            alt={certs[active].title}
            className="max-h-[85vh] max-w-full object-contain rounded-xl shadow-modal"
            onClick={e => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}
