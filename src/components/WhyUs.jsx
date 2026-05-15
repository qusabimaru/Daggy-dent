const items = [
  { title:'Индивидуальный план', text:'Никаких стандартных схем. Врач смотрит на вашу ситуацию и предлагает то, что нужно — не больше.' },
  { title:'Современная диагностика', text:'Цифровой рентген с минимальной дозой облучения. Видим то, что не видно невооружённым глазом.' },
  { title:'Комфорт на каждом этапе', text:'Спокойная атмосфера, внимательный персонал, никакой спешки и очередей.' },
  { title:'Прозрачный подход', text:'Перед лечением — план с ценами. В процессе — объяснения на каждом шаге. После — рекомендации.' },
  { title:'Удобная запись', text:'По телефону или через сайт. Напомним о визите. Если нужно перенести — просто позвоните.' },
  { title:'Понятная коммуникация', text:'Врач объясняет на понятном языке. Администратор отвечает быстро и по делу.' },
]

export default function WhyUs({ onBooking }) {
  return (
    <section id="why-us" className="py-20 lg:py-28 bg-dark text-cream overflow-hidden relative"
      aria-labelledby="why-title">
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{ backgroundImage:"radial-gradient(circle at 1px 1px,#F7F4EF 1px,transparent 0)", backgroundSize:'28px 28px' }}
        aria-hidden="true" />
      <div className="wrap relative">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 mb-14">
          <div className="lg:col-span-6">
            <span className="label text-cream/40 mb-5">Наш подход</span>
            <h2 id="why-title" className="serif text-h2 text-cream mt-4">
              Шесть вещей,<br />
              <em className="italic text-gold">которые делают разницу</em>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 flex items-end">
            <button onClick={onBooking}
              className="btn h-12 px-7 bg-cream text-dark text-[14px] font-medium tracking-wide rounded-full
                         hover:bg-accent hover:text-cream transition-colors duration-200">
              Записаться на приём
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-cream/10">
          {items.map((item, i) => (
            <article key={i}
              className="bg-dark p-7 lg:p-8 hover:bg-white/5 transition-colors duration-300 group">
              <span className="block text-[11px] font-mono text-cream/30 mb-5 tracking-widest">
                / {String(i+1).padStart(2,'0')}
              </span>
              <h3 className="serif text-[20px] text-cream mb-3 group-hover:text-gold transition-colors">
                {item.title}
              </h3>
              <p className="text-[13.5px] text-cream/60 leading-[1.65]">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
