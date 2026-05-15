export default function NotFound() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-5">
      <div className="text-center max-w-md">
        <p className="serif text-[120px] lg:text-[160px] text-dark/10 leading-none mb-4" aria-hidden="true">404</p>
        <h1 className="serif text-h2 text-dark mb-4">Страница не найдена</h1>
        <p className="text-[15px] text-dark-2 leading-relaxed mb-8">
          Возможно, ссылка устарела. Вернитесь на главную — там есть всё нужное.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a href="/" className="btn-dark">На главную</a>
          <a href="tel:+79120505066" className="btn-outline">Позвонить</a>
        </div>
        <p className="mt-10 text-[12px] text-dark-4">Дэги-Дэнт · ул. Сортировочная, 13, Екатеринбург</p>
      </div>
    </div>
  )
}
