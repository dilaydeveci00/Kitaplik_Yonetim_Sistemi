const TUR_STILLERI = {
  basari: 'bg-[#EEF5EE] border-[#C9DEC9] text-[#325E3F]',
  uyari: 'bg-[#FBF0ED] border-[#ECCBC3] text-[#943B2E]',
  bilgi: 'bg-[#FBF6EC] border-[#E4D4B7] text-[#6B5436]',
}

/**
 * Bildirim (Notification) bileşeni.
 * Ekleme, güncelleme ve silme işlemleri sonrası kullanıcıya geri bildirim gösterir.
 */
function Notification({ bildirim, onKapat }) {
  if (!bildirim) return null

  const bildirimStili = TUR_STILLERI[bildirim.tur] || TUR_STILLERI.basari

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 max-w-sm w-[calc(100%-2.5rem)]"
    >
      <div
        className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border shadow-lg ${bildirimStili}`}
      >
        <p className="text-sm font-medium leading-snug">{bildirim.mesaj}</p>
        <button
          type="button"
          onClick={onKapat}
          aria-label="Bildirimi kapat"
          className="p-1 rounded-lg opacity-75 hover:opacity-100 transition-opacity shrink-0"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default Notification
