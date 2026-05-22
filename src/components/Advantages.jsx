const items = [
  {
    title: 'Опытные врачи',
    text: 'Специалисты с практикой 9–14 лет. Регулярное повышение квалификации, работа под увеличением.',
  },
  {
    title: 'Современное оборудование',
    text: 'Цифровой рентген, ультразвуковые инструменты, материалы Dentsply и 3M. Точная диагностика — основа правильного лечения.',
  },
  {
    title: 'Прозрачный план и цена',
    text: 'Перед лечением вы получаете полный план с фиксированной стоимостью. Никаких сюрпризов в кассе.',
  },
  {
    title: 'Комфорт и безболезненность',
    text: 'Современные анестетики, спокойная атмосфера, никакой спешки. Большинство пациентов удивляются, насколько это спокойно.',
  },
  {
    title: 'Стерильность и безопасность',
    text: 'Строгий протокол стерилизации, одноразовые расходники. Всё как должно быть в хорошей клинике.',
  },
  {
    title: 'Понятная коммуникация',
    text: 'Врач объясняет на понятном языке. Администратор отвечает быстро. Вы всегда знаете, что происходит.',
  },
]

export default function Advantages() {
  return (
    <section className="py-20 lg:py-28 bg-cream-2 overflow-hidden" aria-labelledby="adv-title">
      <div className="wrap">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 lg:mb-16">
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

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, i) => (
            <article
              key={i}
              className="bg-cream rounded-[2rem] px-8 py-10 flex flex-col gap-5
                         border border-cream-3 hover:border-accent/30 hover:shadow-card
                         transition-all duration-300 group"
            >
              <span className="font-mono text-[11px] tracking-widest text-dark-4">
                {String(i + 1).padStart(2, '0')}
              </span>

              <h3 className="serif text-[22px] lg:text-[24px] text-dark leading-snug
                             group-hover:text-accent transition-colors duration-200">
                {item.title}
              </h3>

              <div className="h-px w-8 bg-cream-3 group-hover:w-14 group-hover:bg-accent/40
                              transition-all duration-300" />

              <p className="text-[14px] text-dark-3 leading-[1.75]">
                {item.text}
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}
