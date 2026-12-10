import { OKUMA_DURUMLARI } from '../Interfaces/BookInterface'

const DURUM_ROZET_STILLERI = {
  [OKUMA_DURUMLARI.OKUNACAK]: {
    kapsayici: 'bg-[#F7EBD5] text-[#8A5A19] border-[#EBD4AA]',
    nokta: 'bg-[#C88A2E]',
  },
  [OKUMA_DURUMLARI.OKUNUYOR]: {
    kapsayici: 'bg-[#E7EFF3] text-[#355C72] border-[#C9DCE6]',
    nokta: 'bg-[#4C82A1]',
  },
  [OKUMA_DURUMLARI.OKUNDU]: {
    kapsayici: 'bg-[#E6EFE7] text-[#366444] border-[#C6DEC9]',
    nokta: 'bg-[#4E8A60]',
  },
}

/**
 * Tekil kitap kartı (BookCard) bileşeni.
 * Kitap bilgilerini, okuma durumu etiketini ve Düzenle / Sil butonlarını sunar.
 */
function BookCard({ kitap, onDuzenle, onSil }) {
  const durumStili =
    DURUM_ROZET_STILLERI[kitap.okumaDurumu] || DURUM_ROZET_STILLERI[OKUMA_DURUMLARI.OKUNACAK]

  return (
    <article className="bg-[#FFFDF9] border border-[#E6DCCB] hover:border-[#D3C1AA] rounded-2xl p-5 shadow-[0_1px_3px_rgba(53,44,36,0.04)] hover:shadow-[0_6px_18px_rgba(92,74,56,0.08)] transition-all flex flex-col justify-between gap-4">
      <div className="space-y-3">
        {/* Kategori ve Okuma Durumu Etiketleri */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#F3ECE1] text-[#6B5A48] text-xs font-medium">
            {kitap.kategori}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium ${durumStili.kapsayici}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${durumStili.nokta}`} aria-hidden="true" />
            {kitap.okumaDurumu}
          </span>
        </div>

        {/* Başlık ve Yazar / Yıl */}
        <div>
          <h2 className="font-serif-display text-lg font-semibold text-[#352C24] leading-snug break-words">
            {kitap.kitapAdi}
          </h2>
          <p className="mt-1 text-sm text-[#766757] flex items-center flex-wrap gap-x-2 gap-y-0.5 break-words">
            <span className="font-medium text-[#54473B] break-words">{kitap.yazar}</span>
            <span className="text-[#C7B8A4]" aria-hidden="true">
              •
            </span>
            <span>{kitap.yayinYili}</span>
          </p>
        </div>

        {/* Açıklama */}
        <p className="text-sm text-[#6E6052] leading-relaxed line-clamp-3 min-h-[3.75rem] break-words">
          {kitap.aciklama?.trim()
            ? kitap.aciklama
            : 'Bu kitap için henüz açıklama eklenmemiş.'}
        </p>
      </div>

      {/* Alt Aksiyon Butonları */}
      <div className="pt-3.5 border-t border-[#EFE7DA] flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => onDuzenle(kitap)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-[#5C4936] bg-[#F5EFE6] hover:bg-[#E9DEC9] transition-colors focus:outline-none focus:ring-2 focus:ring-[#7C5E42]/30"
        >
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125"
            />
          </svg>
          Düzenle
        </button>

        <button
          type="button"
          onClick={() => onSil(kitap)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-[#A3483A] bg-[#FBF0ED] hover:bg-[#F5DFD9] transition-colors focus:outline-none focus:ring-2 focus:ring-[#B34A3C]/30"
        >
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
            />
          </svg>
          Sil
        </button>
      </div>
    </article>
  )
}

export default BookCard
