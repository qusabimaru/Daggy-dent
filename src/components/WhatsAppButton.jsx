import { useState, useEffect } from 'react'

export default function WhatsAppButton() {
  const [show, setShow] = useState(false)
  const [tip, setTip] = useState(true)

  useEffect(() => {
    const t1 = setTimeout(() => setShow(true), 3000)
    const t2 = setTimeout(() => setTip(false), 8000)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  return (
    <div className={`fixed bottom-24 lg:bottom-8 right-5 lg:right-8 z-40 flex items-center gap-3
      transition-all duration-500 ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
      <div className={`bg-cream border border-cream-3 shadow-card px-4 py-2.5 rounded-xl transition-all duration-300
        ${tip ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} aria-hidden={!tip}>
        <p className="text-[12.5px] font-medium text-dark whitespace-nowrap">Написать в WhatsApp</p>
        <p className="text-[11px] text-dark-3 mt-0.5">Ответим в течение 30 минут</p>
      </div>
      <a href="https://wa.me/79120505066?text=Здравствуйте! Хочу записаться на приём."
        target="_blank" rel="noopener noreferrer"
        className="w-[52px] h-[52px] rounded-full bg-[#25D366] shadow-lift flex items-center justify-center
                   hover:bg-[#20BA5A] active:scale-95 transition-all duration-200"
        aria-label="Написать в WhatsApp" onClick={() => setTip(false)}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
          <path d="M17.5 14.4c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4C8 8 7 9 7 11c0 2 1.5 4 1.7 4.2.2.3 2.9 4.5 7.1 6.1 1 .4 1.8.6 2.4.8 1 .3 1.9.3 2.6.2.8-.1 2.4-1 2.7-1.9.3-.9.3-1.7.2-1.9-.1-.1-.3-.2-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.9.5 3.7 1.4 5.3L2 22l4.8-1.3C8.3 21.5 10.1 22 12 22c5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18.3c-1.7 0-3.4-.5-4.8-1.3l-.3-.2-3.4.9.9-3.3-.2-.3C3.3 14.8 3 13.4 3 12 3 7 7 3 12 3s9 4 9 9-4 8.3-9 8.3z"/>
        </svg>
      </a>
    </div>
  )
}
