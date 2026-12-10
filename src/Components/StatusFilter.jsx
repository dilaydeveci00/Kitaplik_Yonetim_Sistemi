import { OKUMA_DURUM_LISTESI } from '../Interfaces/BookInterface'

/**
 * Okuma durumu filtre (StatusFilter) bileşeni.
 * Tümü, Okunacak, Okunuyor ve Okundu seçenekleriyle kitapları filtreler.
 */
function StatusFilter({ seciliDurum, onDurumDegistir, kitaplar = [], filtrelenmisSayi = 0 }) {
  const secenekler = ['Tümü', ...OKUMA_DURUM_LISTESI]

  const durumSayisiniHesapla = (secenek) => {
    if (secenek === 'Tümü') return kitaplar.length
    return kitaplar.filter((kitap) => kitap.okumaDurumu === secenek).length
  }

  return (
    <div
      aria-label="Okuma durumu filtresi"
      className="bg-[#FFFDF9] border border-[#E6DCCB] rounded-2xl p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
    >
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Okuma durumu">
        {secenekler.map((secenek) => {
          const aktifMi = seciliDurum === secenek
          const sayi = durumSayisiniHesapla(secenek)

          return (
            <button
              key={secenek}
              type="button"
              role="tab"
              aria-selected={aktifMi}
              onClick={() => onDurumDegistir(secenek)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#7C5E42]/30 ${
                aktifMi
                  ? 'bg-[#7C5E42] text-[#FFFDF9] shadow-xs'
                  : 'bg-[#F5EFE6] text-[#5C4E41] hover:bg-[#ECE2D3]'
              }`}
            >
              <span>{secenek}</span>
              <span
                className={`text-xs px-1.5 py-0.5 rounded-md ${
                  aktifMi ? 'bg-[#FFFDF9]/20 text-[#FFFDF9]' : 'bg-[#FFFDF9] text-[#7D6E5D]'
                }`}
              >
                {sayi}
              </span>
            </button>
          )
        })}
      </div>

      <p className="text-xs sm:text-sm text-[#7D6E5D] sm:text-right">
        <span className="font-semibold text-[#4B3F34]">{filtrelenmisSayi}</span> kitap listeleniyor
      </p>
    </div>
  )
}

export default StatusFilter
