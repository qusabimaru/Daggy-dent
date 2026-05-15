import { useState, useEffect } from 'react'
const KEY = 'dd_cookie'

export default function CookieBanner() {
  const [show, setShow] = useState(false)
  useEffect(() => { if (!localStorage.getItem(KEY)) setTimeout(() => setShow(true), 2000) }, [])
  const accept  = () => { localStorage.setItem(KEY,'accepted');  setShow(false) }
  const decline = () => { localStorage.setItem(KEY,'declined'); setShow(false) }
  if (!show) return null
  return (
    <div className="fixed bottom-0 inset-x-0 z-[90] lg:bottom-6 lg:inset-x-auto lg:left-6 lg:max-w-sm animate-fade-up"
      role="dialog" aria-label="Cookies">
      <div className="bg-cream border border-cream-3 shadow-lift p-5 lg:p-6 rounded-t-xl lg:rounded-none">
        <p className="text-[13.5px] text-dark leading-relaxed mb-4">
          Мы используем cookies для корректной работы сайта. Данные не передаются третьим лицам.
        </p>
        <div className="flex gap-2">
          <button onClick={accept}  className="btn-dark flex-1 h-10 text-[13px]">Принять</button>
          <button onClick={decline} className="btn-outline flex-1 h-10 text-[13px]">Отклонить</button>
        </div>
      </div>
    </div>
  )
}
