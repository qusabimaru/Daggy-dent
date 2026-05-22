const hours = [['Пн — Пт','9:00 — 20:00'],['Суббота','10:00 — 18:00'],['Воскресенье','Выходной']]

export default function Contacts({ onBooking }) {
  return (
    <section id="contacts" className="py-20 lg:py-28 bg-cream" aria-labelledby="con-title">
      <div className="wrap">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <span className="label-accent mb-5">Как нас найти</span>
            <h2 id="con-title" className="serif text-h2 text-dark mt-4">Контакты</h2>
          </div>
          <p className="text-[13px] text-dark-3 max-w-xs md:text-right">
            Удобная парковка, рядом остановка транспорта
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-5 lg:gap-6">
          {/* Info */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* Address */}
            <div className="p-6 bg-cream-2 border border-cream-3 rounded-2xl">
              <p className="label mb-3">Адрес</p>
              <p className="serif text-[20px] text-dark leading-snug">
                ул. Сортировочная, 13<br />Екатеринбург
              </p>
              <a href="https://yandex.ru/maps/?text=Сортировочная+улица+13+Екатеринбург"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 text-[13px] font-medium text-accent hover:text-accent-2 transition-colors">
                Открыть на Яндекс.Картах
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                  <path d="M1.5 9.5L9.5 1.5M5 1.5h4.5v4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>

            {/* Phone */}
            <div className="p-6 bg-cream-2 border border-cream-3 rounded-2xl">
              <p className="label mb-3">Телефон</p>
              <a href="tel:+79120505066"
                className="serif text-[28px] text-dark hover:text-accent transition-colors leading-none block">
                +7 912 050-50-66
              </a>
              <p className="text-[12px] text-dark-3 mt-2 mb-4">Звонки · ответ в течение 30 минут</p>
              <a
                href="https://wa.me/79120505066"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[13px] font-medium text-accent hover:text-accent-2 transition-colors"
                aria-label="Написать в WhatsApp"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M20.52 3.48A11.93 11.93 0 0 0 12 0C5.37 0 0 5.37 0 12c0 2.11.55 4.17 1.6 5.99L0 24l6.18-1.62A11.94 11.94 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.2-1.25-6.22-3.48-8.52zM12 22c-1.85 0-3.66-.5-5.24-1.44l-.37-.22-3.87 1.02 1.03-3.77-.24-.39A9.94 9.94 0 0 1 2 12C2 6.48 6.48 2 12 2c2.67 0 5.18 1.04 7.07 2.93A9.94 9.94 0 0 1 22 12c0 5.52-4.48 10-10 10zm5.47-7.4c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51H6.9c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.09 4.49.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" fill="#2B6B5E"/>
                </svg>
                Написать в WhatsApp
              </a>
            </div>

            {/* Hours */}
            <div className="p-6 bg-cream-2 border border-cream-3 rounded-2xl">
              <p className="label mb-4">Режим работы</p>
              <ul className="space-y-2.5">
                {hours.map(([d,t]) => (
                  <li key={d} className="flex items-center justify-between text-[14px]">
                    <span className="text-dark-2">{d}</span>
                    <span className={t==='Выходной' ? 'text-dark-4' : 'font-medium text-dark'}>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a href="tel:+79120505066" className="btn-dark">Позвонить</a>
              <a href="https://yandex.ru/maps/?rtext=~56.8519,60.6122&rtt=auto"
                target="_blank" rel="noopener noreferrer" className="btn-outline">Маршрут</a>
            </div>
            <button onClick={onBooking} className="btn-dark w-full">Записаться на приём</button>
          </div>

          {/* Map */}
          <div className="lg:col-span-7">
            <div className="relative h-[400px] lg:h-full min-h-[500px] border border-cream-3 overflow-hidden bg-cream-2 rounded-2xl">
              <iframe
                title="Карта — Дэги-Дэнт"
                src="https://yandex.ru/map-widget/v1/?ll=60.612200%2C56.851900&z=16&pt=60.612200%2C56.851900%2Cpm2rdm"
                width="100%" height="100%"
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
