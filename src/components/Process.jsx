const steps = [
  { num:'01', title:'Запись',       text:'Позвоните или оставьте заявку. Перезвоним в течение 30 минут и подберём удобное время.', tag:'30 мин' },
  { num:'02', title:'Осмотр',       text:'Врач внимательно осматривает, при необходимости делает снимок. Задаёт вопросы — слушает ответы.', tag:'20–30 мин' },
  { num:'03', title:'План лечения', text:'Понятный план с описанием каждого этапа и фиксированной стоимостью. Никаких сюрпризов.', tag:'До начала' },
  { num:'04', title:'Лечение',      text:'Работаем под современной анестезией — комфортно и без боли. Объясняем каждый шаг.', tag:'По плану' },
  { num:'05', title:'Рекомендации', text:'После лечения врач даёт конкретные рекомендации по уходу и остаётся на связи.', tag:'После визита' },
]

export default function Process({ onBooking }) {
  return (
    <section id="process" className="py-20 lg:py-28 bg-cream overflow-hidden" aria-labelledby="proc-title">
      <div className="wrap">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 lg:mb-14">
          <div>
            <span className="label-accent mb-5">Как это работает</span>
            <h2 id="proc-title" className="serif text-h2 text-dark mt-4">
              Первый визит —<br /><em className="italic">шаг за шагом</em>
            </h2>
          </div>
          <p className="text-[14px] text-dark-3 max-w-xs md:text-right leading-relaxed">
            Объясняем заранее, что вас ждёт — чтобы не было тревоги.
          </p>
        </div>

        {/* Horizontal scroll cards */}
        <div
          className="flex gap-4 overflow-x-auto pb-6 -mx-5 px-5 sm:-mx-8 sm:px-8 xl:-mx-10 xl:px-10 cursor-grab active:cursor-grabbing"
          style={{ scrollbarWidth: 'none' }}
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
            el.scrollLeft = Number(el.dataset.scrollLeft) - (x - Number(el.dataset.startX)) * 1.2
          }}
          onMouseUp={e => { delete e.currentTarget.dataset.down }}
          onMouseLeave={e => { delete e.currentTarget.dataset.down }}
        >
          {steps.map((s) => (
            <article key={s.num}
              className="flex-shrink-0 w-[260px] sm:w-[300px] bg-cream-2 border border-cream-3
                         rounded-2xl p-7 flex flex-col justify-between gap-8
                         hover:border-accent/40 transition-colors duration-200 group">
              <div className="flex items-start justify-between">
                <span className="font-mono text-[11px] tracking-widest text-dark-4">{s.num}</span>
                <span className="text-[11px] font-medium text-accent bg-accent/8 px-2.5 py-1">
                  {s.tag}
                </span>
              </div>
              <div>
                <h3 className="serif text-[22px] text-dark leading-snug mb-3
                               group-hover:text-accent transition-colors duration-200">
                  {s.title}
                </h3>
                <p className="text-[13.5px] text-dark-3 leading-[1.7]">{s.text}</p>
              </div>
            </article>
          ))}
          <div className="flex-shrink-0 w-5 sm:w-8 xl:w-10" aria-hidden="true" />
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center
                        justify-between gap-4 p-6 lg:p-8 bg-cream-2 border border-cream-3 rounded-2xl">
          <p className="text-[15px] text-dark">
            Готовы к первому шагу?{' '}
            <span className="text-dark-3">Запись ни к чему не обязывает.</span>
          </p>
          <button onClick={onBooking} className="btn-dark flex-shrink-0">
            Записаться на приём
          </button>
        </div>
      </div>
    </section>
  )
}
