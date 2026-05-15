const certs = [
  { title:'Лицензия на медицинскую деятельность', issuer:'Минздрав Свердловской области', year:'2024' },
  { title:'Сертификат специалиста', issuer:'УГМУ · Дагестанова З.М.', year:'2023' },
  { title:'Сертификат специалиста', issuer:'УГМУ · Алиев Р.Ш.', year:'2023' },
  { title:'Сертификат специалиста', issuer:'УГМУ · Магомедова П.И.', year:'2023' },
  { title:'Санитарно-эпидемиологическое заключение', issuer:'Роспотребнадзор', year:'2024' },
  { title:'Повышение квалификации', issuer:'Стоматологическая ассоциация России', year:'2024' },
]

export default function Certificates() {
  return (
    <section id="certificates" className="py-20 lg:py-28 bg-cream" aria-labelledby="cert-title">
      <div className="wrap">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <span className="label-accent mb-5">Документы</span>
            <h2 id="cert-title" className="serif text-h2 text-dark mt-4">
              Работаем официально
            </h2>
          </div>
          <p className="text-[13px] text-dark-3 max-w-xs md:text-right leading-relaxed">
            Все документы в порядке. Оригиналы можно посмотреть на ресепшене.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-cream-3">
          {certs.map((c, i) => (
            <div key={i} className="bg-cream p-6 lg:p-7 hover:bg-cream-2 transition-colors duration-200">
              <div className="flex items-start justify-between gap-3 mb-3">
                <span className="text-[11px] font-mono text-dark-4 tracking-widest">
                  {String(i+1).padStart(2,'0')}
                </span>
                <span className="text-[11px] text-dark-4">{c.year}</span>
              </div>
              <h3 className="serif text-[17px] text-dark leading-snug mb-2">{c.title}</h3>
              <p className="text-[12px] text-dark-3 leading-snug">{c.issuer}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[12px] text-dark-4 text-center">
          Номера документов сокращены. Полные реквизиты — по запросу на ресепшене.
        </p>
      </div>
    </section>
  )
}
