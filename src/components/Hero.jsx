export default function Hero({ onBooking }) {
  return (
    <section
      className="relative w-full h-screen min-h-[560px] overflow-hidden"
      aria-label="Главный экран"
    >
      {/* Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/hero.mp4"
        autoPlay muted loop playsInline preload="auto"
        aria-hidden="true"
      />

      {/* Overlay */}
      <div
        className="absolute inset-0 bg-[#1C1C1A]/75"
        aria-hidden="true"
      />

      {/* ── Main content — centered ── */}
      <div className="relative h-full flex flex-col items-center justify-center px-5 text-center pt-[120px] md:pt-[140px]">

        {/* Heading */}
        <h1 className="serif text-[clamp(2.8rem,6.5vw,5rem)] text-cream leading-[1.08] max-w-[14ch] mb-6">
          Место, где<br />
          <em className="not-italic" style={{ color: '#C4A35A' }}>лечат</em> зубы —<br />
          а не просто<br />
          <em className="italic">чинят.</em>
        </h1>

        {/* Subheading */}
        <p className="text-[15px] md:text-[17px] text-cream/75 max-w-[42ch] leading-[1.6] mb-10">
          Принимаем по записи, без очередей и спешки.
          Каждый пациент получает время, внимание и честный план лечения.
        </p>

        {/* CTA */}
        <div className="flex items-center justify-center">
          <button
            onClick={onBooking}
            className="h-12 px-8 rounded-full bg-cream text-dark text-[14px] font-semibold
                       hover:bg-white transition-colors duration-200 whitespace-nowrap"
          >
            Записаться на приём
          </button>
        </div>
      </div>

      {/* ── Bottom strip — tезисы + адрес ── */}
      <div className="absolute bottom-0 inset-x-0">

        {/* Tезисы */}
        <div className="hidden md:flex items-center justify-center gap-8 pb-6">
          {[
            'Без боли',
            'Прозрачные цены',
            'Запись в день обращения',
          ].map((t, i, arr) => (
            <div key={t} className="flex items-center gap-8">
              <span className="text-[12px] font-medium uppercase tracking-[.14em] text-cream/60">
                {t}
              </span>
              {i < arr.length - 1 && (
                <span className="w-1 h-1 rounded-full bg-cream/25" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>

        {/* Address bar */}
        <div className="flex items-center justify-between px-5 md:px-8 xl:px-10 py-3
                        border-t border-cream/15 max-w-site mx-auto w-full">
          <div className="flex items-center gap-2 text-[12px] text-cream/55">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M6 1C4.3 1 3 2.3 3 4c0 2.5 3 7 3 7s3-4.5 3-7c0-1.7-1.3-3-3-3z"
                stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round"/>
              <circle cx="6" cy="4" r="1" stroke="currentColor" strokeWidth="1.1"/>
            </svg>
            <span>ул. Сортировочная, 13, Екатеринбург</span>
          </div>
          <div className="flex items-center gap-2 text-[12px] text-cream/55">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.1"/>
              <path d="M6 3.5V6l2 1.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
            </svg>
            <span>Пн–Пт 9:00–20:00 · Сб 10:00–18:00</span>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-20 md:bottom-24 left-1/2 -translate-x-1/2
                      flex flex-col items-center gap-1.5 animate-bounce md:hidden">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 3v10M4 9l4 4 4-4" stroke="rgba(247,244,239,0.4)"
                strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </section>
  )
}
