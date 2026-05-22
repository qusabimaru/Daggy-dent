import { useState, useRef, useCallback } from 'react'

const cases = [
  { id:1, title:'Реставрация зубов', tag:'Терапия',
    before:'/works-before.png',
    after:'/works-after.png',
    desc:'Восстановление формы и цвета зубов. Результат виден сразу после первого визита.' },
  { id:2, title:'Реставрация передних зубов', tag:'Терапия',
    before:'/images/WXC1E7cEU3aZ9H33NeFTcHZ-brXTzdCyxSTY8OYTEP7Qrk0-HXcUUr5pXUtd7-tG6Yfe9zwPc4P2lPclGHc-zDjn.jpg',
    after:'/images/Yr5ky1VCR0kkCLYfpXauTah9kgq1-NfDW1k1jTJeK03gvVldGAr2AW0kLJ5szqF9ExqU5I6GUi-pyPOQCjfsUjiZ.jpg',
    desc:'Восстановление скола и изменение формы двух центральных резцов. Один визит, материал Enamel Plus.' },
  { id:3, title:'Профессиональная гигиена', tag:'Гигиена',
    before:'/images/Aw2Gj08HD3ZCv81xq3vbPCRiEGhKJe2To8Fk7v7pibBThMjEnlUFoj1zcnN4ar_HuFvKPogr8Qt9f534RNs-gm0S (1).jpg',
    after:'/images/Aw2Gj08HD3ZCv81xq3vbPCRiEGhKJe2To8Fk7v7pibBThMjEnlUFoj1zcnN4ar_HuFvKPogr8Qt9f534RNs-gm0S.jpg',
    desc:'Ультразвук, Air Flow, полировка. Зубы светлее на 1–2 тона без отбеливания.' },
  { id:4, title:'Керамическая коронка', tag:'Ортопедия',
    before:'/images/Dv26INUA1bzuTzi418FW8MYXD3qNdNZCUdsgOtmayiiizQGtxPo3iK0Fz2VVpQ1i3A4kG7dlc3LKrZjUQtVVlD1A.jpg',
    after:'/images/srpqxG8L-2lScgTBWG3V4vbsE4-BS9O-4G_0sL4PssSMsMPOgmTnjr7GT5D6GRzUOaUOX3l1NI6YfjOwq3JY_wau.jpg',
    desc:'Безметалловая коронка из диоксида циркония. Цвет подобран по соседним зубам.' },
]

function Slider({ before, after }) {
  const [pos, setPos] = useState(50)
  const ref = useRef(null)
  const drag = useRef(false)
  const calc = useCallback(x => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return 50
    return Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100))
  }, [])
  return (
    <div ref={ref} className="relative w-full aspect-[4/3] bg-cream-2 overflow-hidden cursor-col-resize select-none"
      onMouseMove={e => { if (drag.current) setPos(calc(e.clientX)) }}
      onMouseUp={() => drag.current = false}
      onMouseLeave={() => drag.current = false}
      onTouchStart={() => drag.current = true}
      onTouchMove={e => { if (drag.current) { e.preventDefault(); setPos(calc(e.touches[0].clientX)) } }}
      onTouchEnd={() => drag.current = false}
      style={{ touchAction: 'none' }}>
      <img src={after} alt="После" className="absolute inset-0 w-full h-full object-cover" draggable={false}
        onError={e => e.currentTarget.parentElement.style.background='#EDE9E1'} />
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath:`inset(0 ${100-pos}% 0 0)` }}>
        <img src={before} alt="До" className="absolute inset-0 w-full h-full object-cover" draggable={false} />
        <span className="absolute top-3 left-3 text-[10px] font-semibold uppercase tracking-[.12em] text-cream bg-dark/60 px-2.5 py-1">До</span>
      </div>
      <span className="absolute top-3 right-3 text-[10px] font-semibold uppercase tracking-[.12em] text-cream bg-accent/80 px-2.5 py-1">После</span>
      <div className="absolute top-0 bottom-0 w-px bg-cream/80" style={{ left:`${pos}%` }} />
      <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 bg-cream border border-cream-3 shadow-lift flex items-center justify-center cursor-col-resize z-10"
        style={{ left:`${pos}%` }}
        onMouseDown={e => { drag.current=true; e.preventDefault() }}
        onTouchStart={e => { drag.current=true; e.stopPropagation() }}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M4 3l-3 4 3 4M10 3l3 4-3 4" stroke="#2B6B5E" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  )
}

export default function BeforeAfter({ onBooking }) {
  const [active, setActive] = useState(0)
  const c = cases[active]
  return (
    <section id="results" className="py-20 lg:py-28 bg-cream-2" aria-labelledby="ba-title">
      <div className="wrap">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <span className="label-accent mb-5">Клинические случаи</span>
            <h2 id="ba-title" className="serif text-h2 text-dark mt-4">До и после</h2>
          </div>
          <p className="text-[13px] text-dark-3 max-w-xs md:text-right">
            Публикуем с согласия пациентов.<br/>Перетащите разделитель для сравнения.
          </p>
        </div>
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-7"><Slider key={c.id} before={c.before} after={c.after} /></div>
          <div className="lg:col-span-5 flex flex-col gap-4">
            {cases.map((item, i) => (
              <button key={item.id} onClick={() => setActive(i)}
                className={`text-left p-5 border rounded-2xl transition-all duration-200
                  ${active===i ? 'border-accent bg-cream' : 'border-cream-3 bg-cream hover:border-dark-4'}`}>
                <span className={`text-[11px] font-semibold uppercase tracking-[.12em] ${active===i ? 'text-accent' : 'text-dark-4'}`}>
                  {item.tag}
                </span>
                <p className="serif text-[18px] text-dark mt-1">{item.title}</p>
              </button>
            ))}
            <div className="p-5 bg-cream border border-cream-3 mt-2 rounded-2xl">
              <p className="text-[14px] text-dark-2 leading-[1.65]">{c.desc}</p>
            </div>
            <button onClick={onBooking} className="btn-dark w-full mt-2">
              Хочу такой же результат
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
