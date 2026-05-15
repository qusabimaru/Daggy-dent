import { useState, useEffect } from 'react'

const nav = [
  { label: 'Услуги',     href: '#services' },
  { label: 'Врачи',      href: '#doctors'  },
  { label: 'Цены',       href: '#prices'   },
  { label: 'Результаты', href: '#results'  },
  { label: 'Отзывы',     href: '#reviews'  },
  { label: 'Контакты',   href: '#contacts' },
]

const VkIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M15.07 2H8.93C3.33 2 2 3.33 2 8.93v6.14C2 20.67 3.33 22 8.93 22h6.14C20.67 22 22 20.67 22 15.07V8.93C22 3.33 20.67 2 15.07 2zm3.08 13.5h-1.6c-.6 0-.79-.48-1.87-1.57-1-.93-1.4-.93-1.64-.93-.33 0-.43.1-.43.57v1.43c0 .4-.13.64-1.17.64-1.73 0-3.64-1.05-4.99-3C5.3 10.55 4.7 8.45 4.7 8c0-.24.1-.47.57-.47h1.6c.43 0 .59.2.76.66.83 2.4 2.23 4.5 2.8 4.5.22 0 .32-.1.32-.65V9.7c-.07-1.17-.68-1.27-.68-1.68 0-.2.16-.4.43-.4h2.52c.36 0 .49.2.49.62v3.33c0 .36.16.49.26.49.22 0 .4-.13.8-.53 1.24-1.39 2.13-3.52 2.13-3.52.12-.24.32-.47.75-.47h1.6c.48 0 .59.25.48.62-.2.93-2.16 3.7-2.16 3.7-.17.28-.23.4 0 .71.17.24.72.74 1.09 1.18.67.77 1.19 1.41 1.33 1.86.12.44-.1.67-.57.67z"/>
  </svg>
)

const WaIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.5 14.4c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4C8 8 7 9 7 11c0 2 1.5 4 1.7 4.2.2.3 2.9 4.5 7.1 6.1 1 .4 1.8.6 2.4.8 1 .3 1.9.3 2.6.2.8-.1 2.4-1 2.7-1.9.3-.9.3-1.7.2-1.9-.1-.1-.3-.2-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.9.5 3.7 1.4 5.3L2 22l4.8-1.3C8.3 21.5 10.1 22 12 22c5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18.3c-1.7 0-3.4-.5-4.8-1.3l-.3-.2-3.4.9.9-3.3-.2-.3C3.3 14.8 3 13.4 3 12 3 7 7 3 12 3s9 4 9 9-4 8.3-9 8.3z"/>
  </svg>
)

function IconCircle({ href, label, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
       className="w-10 h-10 rounded-full border border-cream/40 text-cream
                  flex items-center justify-center flex-shrink-0
                  hover:bg-cream/10 hover:border-cream transition-all duration-200">
      {children}
    </a>
  )
}

export default function Header({ onBooking }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open)
    return () => document.body.classList.remove('no-scroll')
  }, [open])

  const go = (e, href) => {
    e.preventDefault(); setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      {/* ── Header — absolute, transparent, over video ── */}
      <header className="absolute inset-x-0 top-0 z-50 bg-transparent">

        {/* Row 1: address only */}
        <div className="hidden md:block">
          <div className="wrap h-9 flex items-center text-[12.5px]">
            <span className="font-medium text-cream/80">
              г. Екатеринбург, ул. Сортировочная, 13
            </span>
          </div>
        </div>

        {/* Row 2: socials+hours / logo / CTA */}
        <div className="wrap relative h-[110px] md:h-[124px] flex items-center">

          {/* Left: socials + hours */}
          <div className="hidden md:flex items-center gap-4 absolute left-5 md:left-8 xl:left-10">
            <div className="flex items-center gap-2">
              <IconCircle href="https://wa.me/79120505066" label="WhatsApp"><WaIcon /></IconCircle>
              <IconCircle href="https://vk.com/daggydent" label="ВКонтакте"><VkIcon /></IconCircle>
            </div>
            <div className="text-[12px] leading-[1.4] font-medium text-cream/80">
              <p>Пн–Пт 9:00 до 20:00</p>
              <p>Сб 10:00 до 18:00</p>
            </div>
          </div>

          {/* Logo — centered, lifted */}
          <a href="/" aria-label="Дэги-Дэнт — главная"
             className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-[58%]
                        flex flex-col items-center leading-none">
            <span className="serif text-[34px] md:text-[44px] tracking-[-0.01em] text-cream">
              Дэги-Дэнт
            </span>
            <span className="text-[10px] md:text-[11px] font-sans uppercase tracking-[.22em] mt-1.5 text-cream/60">
              центр стоматологии
            </span>
          </a>

          {/* Right: mobile burger only */}
          <div className="absolute right-5 md:right-8 xl:right-10 flex items-center gap-2">
            {/* Mobile burger */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden w-10 h-10 flex flex-col justify-center gap-[5px]"
              aria-label={open ? 'Закрыть' : 'Меню'} aria-expanded={open}>
              <span className={`h-[1.5px] w-[20px] mx-auto bg-cream transition-all duration-200
                ${open ? 'rotate-45 translate-y-[6.5px]' : ''}`} />
              <span className={`h-[1.5px] w-[20px] mx-auto bg-cream transition-all duration-200
                ${open ? 'opacity-0' : ''}`} />
              <span className={`h-[1.5px] w-[20px] mx-auto bg-cream transition-all duration-200
                ${open ? '-rotate-45 -translate-y-[6.5px]' : ''}`} />
            </button>
          </div>
        </div>

        {/* Row 3: burger + nav — desktop only */}
        <div className="hidden md:block border-b-[3px] border-cream/40">
          <div className="wrap">
            <nav className="flex items-center h-12" aria-label="Навигация">

              {nav.map(l => (
                <a key={l.href} href={l.href} onClick={e => go(e, l.href)}
                   className="flex-1 h-full flex items-center justify-center text-[13px] font-semibold
                              text-cream hover:text-white transition-colors duration-200 relative group">
                  {l.label}
                  <span className="absolute bottom-[-3px] left-0 right-0 h-[3px] bg-cream
                                   scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
                </a>
              ))}

              {/* Burger — right */}
              <button onClick={() => setOpen(!open)}
                className="h-full pr-0 pl-4 flex flex-col justify-center gap-[5px] flex-shrink-0
                           text-cream hover:opacity-75 transition-opacity duration-200"
                aria-label={open ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={open}>
                <span className={`h-[1.5px] w-[18px] block bg-current transition-all duration-200
                  ${open ? 'rotate-45 translate-y-[6.5px]' : ''}`} />
                <span className={`h-[1.5px] w-[18px] block bg-current transition-all duration-200
                  ${open ? 'opacity-0' : ''}`} />
                <span className={`h-[1.5px] w-[18px] block bg-current transition-all duration-200
                  ${open ? '-rotate-45 -translate-y-[6.5px]' : ''}`} />
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* ── Mobile drawer ── */}
      <div className={`fixed inset-0 z-40 transition-opacity duration-300
        ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        aria-hidden={!open}>
        <div className="absolute inset-0 bg-dark/40" onClick={() => setOpen(false)} />
        <div className={`absolute top-0 right-0 bottom-0 w-[85vw] max-w-sm bg-cream
          flex flex-col transition-transform duration-300
          ${open ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="h-16 flex items-center px-5 border-b border-cream-3">
            <span className="serif text-[24px] text-dark">Дэги-Дэнт</span>
          </div>
          <nav className="flex-1 overflow-y-auto py-4 px-2">
            {nav.map((l, i) => (
              <a key={l.href} href={l.href} onClick={e => go(e, l.href)}
                 className="flex items-center px-4 py-3.5 text-[16px] text-dark
                            border-b border-cream-3/60 hover:text-accent transition-colors"
                 style={{ transitionDelay: open ? `${i * 40}ms` : '0ms' }}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="p-5 border-t border-cream-3 space-y-3">
            <a href="tel:+79120505066" className="block text-[18px] font-medium text-dark">
              +7 912 050-50-66
            </a>
            <p className="text-[12px] text-dark-3">ул. Сортировочная, 13 · Пн–Пт 9–20, Сб 10–18</p>
            <div className="flex gap-2 pt-1">
              <a href="https://wa.me/79120505066" target="_blank" rel="noopener noreferrer"
                 aria-label="WhatsApp"
                 className="w-10 h-10 rounded-full border border-cream-3 flex items-center justify-center text-dark-2 hover:text-dark transition-colors">
                <WaIcon />
              </a>
              <a href="https://vk.com/daggydent" target="_blank" rel="noopener noreferrer"
                 aria-label="ВКонтакте"
                 className="w-10 h-10 rounded-full border border-cream-3 flex items-center justify-center text-dark-2 hover:text-dark transition-colors">
                <VkIcon />
              </a>
            </div>
            <button onClick={() => { setOpen(false); onBooking() }} className="btn-dark w-full">
              Записаться на приём
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
