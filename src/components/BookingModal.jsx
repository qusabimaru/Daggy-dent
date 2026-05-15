import { useState, useEffect, useRef } from 'react'

const slots = [
  {v:'morning',l:'Утро · 9–12'},{v:'midday',l:'День · 12–15'},
  {v:'evening',l:'Вечер · 15–20'},{v:'saturday',l:'Суббота'},{v:'any',l:'Любое'},
]
const init = { name:'', phone:'', time:'', comment:'' }

export default function BookingModal({ isOpen, onClose }) {
  const [form, setForm] = useState(init)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)
  const [loading, setLoading] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (isOpen) { document.body.classList.add('no-scroll'); setTimeout(() => ref.current?.focus(), 150) }
    else document.body.classList.remove('no-scroll')
    return () => document.body.classList.remove('no-scroll')
  }, [isOpen])

  useEffect(() => {
    const fn = e => { if (e.key==='Escape' && isOpen) close() }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [isOpen])

  const close = () => {
    if (loading) return
    onClose()
    setTimeout(() => { setForm(init); setErrors({}); setDone(false) }, 300)
  }

  const set = (k, v) => { setForm(p => ({...p,[k]:v})); if (errors[k]) setErrors(p => ({...p,[k]:''})) }

  const submit = async e => {
    e.preventDefault()
    const err = {}
    if (!form.name.trim()) err.name = 'Введите имя'
    if (!form.phone.trim()) err.phone = 'Введите телефон'
    else if (!/^[\d\s+\-()]{7,}$/.test(form.phone.trim())) err.phone = 'Проверьте номер'
    if (Object.keys(err).length) { setErrors(err); return }
    setLoading(true)
    try {
      const res = await fetch('https://formspree.io/f/xpwzgvqk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          time: form.time || 'не указано',
          comment: form.comment || '',
        }),
      })
      if (res.ok) {
        setDone(true)
      } else {
        alert('Ошибка отправки. Позвоните нам: +7 912 050-50-66')
      }
    } catch {
      alert('Нет соединения. Позвоните нам: +7 912 050-50-66')
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6"
      role="dialog" aria-modal="true" aria-labelledby="modal-h">
      <div className="absolute inset-0 bg-dark/50 animate-fade-in" onClick={close} aria-hidden="true" />
      <div className="relative w-full sm:max-w-md bg-cream animate-fade-up overflow-y-auto shadow-modal"
        style={{ maxHeight:'92vh' }}>
        {/* Header */}
        <div className="sticky top-0 bg-cream z-10 px-6 lg:px-8 pt-6 pb-5 border-b border-cream-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="modal-h" className="serif text-[28px] text-dark leading-snug">
                {done ? 'Заявка принята' : 'Запись на приём'}
              </h2>
              {!done && <p className="text-[12px] text-dark-3 mt-1">Перезвоним в течение 30 минут</p>}
            </div>
            <button onClick={close}
              className="w-8 h-8 rounded-full border border-cream-3 flex items-center justify-center text-dark-3 hover:border-dark-4 hover:text-dark transition-colors flex-shrink-0">
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                <path d="M1 1l9 9M10 1L1 10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="px-6 lg:px-8 py-6">
          {done ? (
            <div className="text-center py-4">
              <div className="w-14 h-14 bg-accent/10 flex items-center justify-center mx-auto mb-5">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12l5 5 9-10" stroke="#2B6B5E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="serif text-[22px] text-dark mb-2">Спасибо, {form.name}!</h3>
              <p className="text-[14px] text-dark-2 leading-relaxed mb-6">
                Перезвоним на <span className="font-medium">{form.phone}</span> в ближайшие 30 минут.
              </p>
              <a href="tel:+79120505066" className="block text-[13px] text-dark-3 mb-6">
                Срочно? <span className="text-accent font-medium">+7 912 050-50-66</span>
              </a>
              <button onClick={close} className="btn-dark w-full">Закрыть</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-5">
              {[
                {id:'name',label:'Ваше имя',type:'text',ph:'Как к вам обращаться',auto:'given-name',req:true},
                {id:'phone',label:'Телефон',type:'tel',ph:'+7 ___ ___-__-__',auto:'tel',req:true},
              ].map(f => (
                <div key={f.id}>
                  <label htmlFor={`m-${f.id}`} className="block text-[12px] font-semibold uppercase tracking-[.1em] text-dark-3 mb-2">
                    {f.label} {f.req && <span className="text-accent">*</span>}
                  </label>
                  <input ref={f.id==='name' ? ref : undefined}
                    id={`m-${f.id}`} type={f.type} value={form[f.id]}
                    onChange={e => set(f.id, e.target.value)}
                    placeholder={f.ph} autoComplete={f.auto}
                    className={`w-full px-4 py-3.5 bg-cream-2 border text-[15px] text-dark
                                placeholder-dark-4 focus:bg-cream focus:border-accent transition-colors
                                ${errors[f.id] ? 'border-red-400' : 'border-cream-3'}`}
                    aria-invalid={!!errors[f.id]} />
                  {errors[f.id] && <p className="mt-1.5 text-[11px] text-red-500" role="alert">{errors[f.id]}</p>}
                </div>
              ))}

              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[.1em] text-dark-3 mb-2.5">
                  Удобное время
                </p>
                <div className="flex flex-wrap gap-2">
                  {slots.map(s => (
                    <button key={s.v} type="button" onClick={() => set('time', s.v)}
                      className={`px-3.5 py-2 text-[12.5px] border transition-all duration-150
                        ${form.time===s.v ? 'bg-dark text-cream border-dark' : 'bg-cream-2 text-dark-2 border-cream-3 hover:border-dark-4'}`}>
                      {s.l}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="m-comment" className="block text-[12px] font-semibold uppercase tracking-[.1em] text-dark-3 mb-2">
                  Комментарий <span className="text-dark-4 normal-case tracking-normal font-normal">(необязательно)</span>
                </label>
                <textarea id="m-comment" value={form.comment} onChange={e => set('comment', e.target.value)}
                  placeholder="Что беспокоит или какая услуга нужна" rows={2}
                  className="w-full px-4 py-3.5 bg-cream-2 border border-cream-3 text-[15px] text-dark
                             placeholder-dark-4 focus:bg-cream focus:border-accent transition-colors resize-none" />
              </div>

              <button type="submit" disabled={loading} className="btn-dark w-full h-12 mt-2 disabled:opacity-60">
                {loading ? 'Отправляем...' : 'Отправить заявку'}
              </button>
              <p className="text-[11px] text-dark-4 text-center leading-relaxed">
                Нажимая кнопку, вы соглашаетесь с обработкой персональных данных
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
