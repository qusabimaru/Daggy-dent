const year = new Date().getFullYear()
const links = [
  {label:'Услуги',href:'#services'},{label:'Врачи',href:'#doctors'},
  {label:'Цены',href:'#prices'},{label:'Результаты',href:'#results'},
  {label:'Отзывы',href:'#reviews'},{label:'Контакты',href:'#contacts'},
]

export default function Footer({ onBooking }) {
  const go = (e, href) => { e.preventDefault(); document.querySelector(href)?.scrollIntoView({behavior:'smooth'}) }
  return (
    <footer className="bg-dark text-cream" role="contentinfo">
      <div className="wrap">
        {/* Top */}
        <div className="py-14 lg:py-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-5">
              <span className="serif text-[26px] text-cream leading-none block">Дэги-Дэнт</span>
              <span className="text-[9px] font-sans uppercase tracking-[.22em] text-cream/40 mt-1 block">центр стоматологии</span>
            </div>
            <p className="text-[13px] text-cream/60 leading-[1.65] mb-6 max-w-xs">
              Современная стоматологическая клиника в Екатеринбурге. Бережное лечение, точная диагностика.
            </p>
            {onBooking && (
              <button onClick={onBooking}
                className="btn h-10 px-5 bg-cream text-dark text-[13px] font-medium rounded-full hover:bg-accent hover:text-cream transition-colors">
                Записаться
              </button>
            )}
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[.16em] text-cream/40 font-medium mb-5">Разделы</p>
            <nav aria-label="Подвал">
              <ul className="space-y-2.5">
                {links.map(l => (
                  <li key={l.href}>
                    <a href={l.href} onClick={e => go(e, l.href)}
                      className="text-[13.5px] text-cream/70 hover:text-cream transition-colors">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[.16em] text-cream/40 font-medium mb-5">Контакты</p>
            <a href="tel:+79120505066" className="block serif text-[20px] text-cream hover:text-gold transition-colors mb-3">
              +7 912 050-50-66
            </a>
            <p className="text-[13px] text-cream/60 leading-[1.6]">
              ул. Сортировочная, 13<br />Екатеринбург, 620137
            </p>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[.16em] text-cream/40 font-medium mb-5">Часы работы</p>
            <ul className="space-y-2 text-[13px]">
              <li className="flex justify-between gap-4"><span className="text-cream/60">Пн–Пт</span><span className="text-cream/90">9:00–20:00</span></li>
              <li className="flex justify-between gap-4"><span className="text-cream/60">Суббота</span><span className="text-cream/90">10:00–18:00</span></li>
              <li className="flex justify-between gap-4"><span className="text-cream/60">Воскресенье</span><span className="text-cream/40">—</span></li>
            </ul>
          </div>
        </div>

        {/* Legal */}
        <div className="py-5 border-t border-cream/10 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <p className="text-[11px] text-cream/30">© {year} Дэги-Дэнт. Все права защищены.</p>
          <p className="text-[11px] text-cream/20 max-w-2xl md:text-right leading-relaxed">
            Информация носит ознакомительный характер и не является публичной офертой.
            Имеются противопоказания — необходима консультация специалиста.
          </p>
        </div>
      </div>
    </footer>
  )
}
