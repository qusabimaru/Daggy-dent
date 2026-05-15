import { doctors } from '../data/doctors'

export default function Doctors({ onBooking }) {
  return (
    <section id="doctors" className="py-20 lg:py-28 bg-cream-2" aria-labelledby="doc-title">
      <div className="wrap">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 lg:mb-14">
          <div>
            <span className="label-accent mb-5">Специалисты</span>
            <h2 id="doc-title" className="serif text-h2 text-dark mt-4">
              Наши врачи
            </h2>
          </div>
          <p className="text-[14px] text-dark-3 max-w-sm md:text-right leading-relaxed">
            Небольшая команда — осознанный выбор. Ваш врач знает вашу историю
            и не передаёт вас по кругу.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
          {doctors.map(d => (
            <article key={d.id}
              className="bg-cream border border-cream-3 overflow-hidden
                         hover:shadow-card hover:border-accent/30 transition-all duration-300 group">
              {/* Photo */}
              <div className="relative aspect-[3/4] bg-cream-2 overflow-hidden">
                {/* Placeholder shown behind the image */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-cream-2 z-0 select-none"
                  aria-hidden="true">
                  {/* Decorative pattern */}
                  <div className="absolute inset-0 opacity-[0.06]"
                    style={{ backgroundImage:'radial-gradient(circle at 1px 1px,#2B6B5E 1px,transparent 0)', backgroundSize:'18px 18px' }} />
                  <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mb-3 relative z-10">
                    <span className="serif text-[40px] text-accent leading-none">{d.initials}</span>
                  </div>
                  <span className="text-[11px] uppercase tracking-[.14em] text-dark-4 relative z-10">{d.role}</span>
                </div>
                <img src={d.photo} alt={d.name}
                  className="absolute inset-0 w-full h-full object-cover z-10
                             group-hover:scale-[1.02] transition-transform duration-500"
                  loading="lazy"
                  onError={e => { e.currentTarget.style.display='none' }} />
                <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-cream to-transparent" />
                <div className="absolute bottom-4 left-4 bg-cream px-3 py-1.5 border border-cream-3">
                  <span className="text-[11px] font-semibold text-accent">{d.years} лет практики</span>
                </div>
              </div>
              {/* Info */}
              <div className="p-6">
                <h3 className="serif text-[20px] text-dark leading-snug">{d.name}</h3>
                <p className="text-[12px] font-semibold uppercase tracking-[.1em] text-accent mt-1.5">{d.role}</p>
                <p className="text-[13.5px] text-dark-2 leading-[1.6] mt-4">{d.bio}</p>
                <p className="text-[12px] text-dark-3 mt-3 pt-3 border-t border-cream-3">{d.education}</p>
                <button onClick={onBooking}
                  className="btn-outline w-full mt-5 h-10 text-[13px]"
                  aria-label={`Записаться к ${d.name}`}>
                  Записаться к врачу
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
