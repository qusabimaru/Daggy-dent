export default function Promo({ onBooking }) {
  return (
    <section className="bg-dark text-cream py-14 lg:py-16" aria-label="Акция для новых пациентов">
      <div className="wrap">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-8">
            <span className="label text-cream/50 mb-5">Для новых пациентов</span>
            <h2 className="serif text-h2 text-cream mt-4 mb-4 leading-[1.05]">
              Первый визит — консультация<br className="hidden sm:block" />
              и снимок за <span className="text-gold">500 ₽</span>
            </h2>
            <p className="text-[15px] text-cream/70 leading-relaxed max-w-[52ch]">
              Врач осмотрит, сделает снимок при необходимости и составит
              понятный план лечения с ценами. Без давления и навязанных процедур.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
              {['Осмотр у врача', 'Прицельный снимок', 'План лечения', 'Ответы на вопросы'].map(i => (
                <li key={i} className="flex items-center gap-2 text-[13px] text-cream/60">
                  <span className="w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3">
            <button onClick={onBooking} className="btn-accent w-full lg:w-auto">
              Записаться за 500 ₽
            </button>
            <a href="tel:+79120505066"
               className="text-center text-[13px] text-cream/50 hover:text-cream transition-colors">
              или позвоните: +7 912 050-50-66
            </a>
            <p className="text-[11px] text-cream/30 text-center leading-relaxed">
              Только для новых пациентов · Запись обязательна
            </p>
            <div className="flex items-center justify-center gap-2 mt-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-gold" />
              </span>
              <p className="text-[11px] text-cream/40">Осталось 3 места на этой неделе</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
