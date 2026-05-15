const items = [
  {
    num: '01',
    title: 'Опытные врачи',
    text: 'Специалисты с практикой 9–14 лет. Регулярное повышение квалификации, работа под увеличением.',
  },
  {
    num: '02',
    title: 'Современное оборудование',
    text: 'Цифровой рентген, ультразвуковые инструменты, материалы Dentsply и 3M. Точная диагностика — основа правильного лечения.',
  },
  {
    num: '03',
    title: 'Прозрачный план и цена',
    text: 'Перед лечением вы получаете полный план с фиксированной стоимостью. Никаких сюрпризов в кассе.',
  },
  {
    num: '04',
    title: 'Комфорт и безболезненность',
    text: 'Современные анестетики, спокойная атмосфера, никакой спешки. Большинство пациентов удивляются, насколько это спокойно.',
  },
  {
    num: '05',
    title: 'Стерильность и безопасность',
    text: 'Строгий протокол стерилизации, одноразовые расходники. Всё как должно быть в хорошей клинике.',
  },
  {
    num: '06',
    title: 'Понятная коммуникация',
    text: 'Врач объясняет на понятном языке. Администратор отвечает быстро. Вы всегда знаете, что происходит.',
  },
]

export default function Advantages() {
  return (
    <section className="py-20 lg:py-28 bg-cream-2 overflow-hidden" aria-labelledby="adv-title">
      <div className="wrap">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <span className="label-accent mb-5">Почему выбирают нас</span>
            <h2 id="adv-title" className="serif text-h2 text-dark mt-4">
              Клиника, в которой<br />
              <em className="italic">удобно лечиться</em>
            </h2>
          </div>
          <p className="text-[14px] text-dark-3 max-w-xs md:text-right leading-relaxed">
            Без потока, без давления,<br />без сюрпризов в счёте.
          </p>
        </div>
      </div>

      {/* Scroll track — full width, no wrap */}
      <div
        className="flex gap-4 overflow-x-auto pb-6 px-5 sm:px-8 xl:px-10 cursor-grab active:cursor-grabbing"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        onMouseDown={e => {
          const el = e.currentTarget
          el.dataset.down = '1'
          el.dataset.startX = e.pageX - el.offsetLeft
          el.dataset.scrollLeft = el.scrollLeft
        }}
        onMouseMove={e => {
          const el = e.currentTarget
          if (!el.dataset.down) return
          const x = e.pageX - el.offsetLeft
          const walk = (x - Number(el.dataset.startX)) * 1.2
          el.scrollLeft = Number(el.dataset.scrollLeft) - walk
        }}
        onMouseUp={e => { delete e.currentTarget.dataset.down }}
        onMouseLeave={e => { delete e.currentTarget.dataset.down }}
      >
        {items.map((item) => (
          <article
            key={item.num}
            className="flex-shrink-0 w-[280px] sm:w-[320px] bg-cream border border-cream-3
                       p-7 flex flex-col justify-between gap-10
                       hover:border-accent/40 hover:bg-cream transition-colors duration-200 group"
          >
            {/* Decorative corner mark */}
            <div className="flex justify-end">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"
                className="text-cream-3 group-hover:text-accent/30 transition-colors duration-200">
                <path d="M1 1h14v14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>

            {/* Content */}
            <div>
              <h3 className="serif text-[22px] text-dark leading-snug mb-3
                             group-hover:text-accent transition-colors duration-200">
                {item.title}
              </h3>
              <p className="text-[13.5px] text-dark-3 leading-[1.7]">
                {item.text}
              </p>
            </div>
          </article>
        ))}

        {/* End spacer */}
        <div className="flex-shrink-0 w-5 sm:w-8 xl:w-10" aria-hidden="true" />
      </div>

      {/* Scroll hint — dots only */}
      <div className="wrap mt-5 flex items-center gap-1" aria-hidden="true">
        {items.map((_, i) => (
          <span key={i} className="block w-5 h-px bg-cream-3" />
        ))}
      </div>
    </section>
  )
}
