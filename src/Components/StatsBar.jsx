import { OKUMA_DURUMLARI } from '../Interfaces/BookInterface'

/**
 * Özet istatistik çubuğu (StatsBar) bileşeni.
 * Toplam kitap ve okuma durumlarına göre anlık sayıları gösterir.
 */
function StatsBar({ kitaplar = [] }) {
  const toplamSayi = kitaplar.length
  const okunacakSayisi = kitaplar.filter((k) => k.okumaDurumu === OKUMA_DURUMLARI.OKUNACAK).length
  const okunuyorSayisi = kitaplar.filter((k) => k.okumaDurumu === OKUMA_DURUMLARI.OKUNUYOR).length
  const okunduSayisi = kitaplar.filter((k) => k.okumaDurumu === OKUMA_DURUMLARI.OKUNDU).length

  const istatistikler = [
    {
      etiket: 'Toplam Kitap',
      deger: toplamSayi,
      noktaStili: 'bg-[#7C5E42]',
      rozetStili: 'bg-[#F3ECE1] text-[#6E543B]',
    },
    {
      etiket: OKUMA_DURUMLARI.OKUNACAK,
      deger: okunacakSayisi,
      noktaStili: 'bg-[#C88A2E]',
      rozetStili: 'bg-[#F7EBD5] text-[#8A5A19]',
    },
    {
      etiket: OKUMA_DURUMLARI.OKUNUYOR,
      deger: okunuyorSayisi,
      noktaStili: 'bg-[#4C82A1]',
      rozetStili: 'bg-[#E7EFF3] text-[#355C72]',
    },
    {
      etiket: OKUMA_DURUMLARI.OKUNDU,
      deger: okunduSayisi,
      noktaStili: 'bg-[#4E8A60]',
      rozetStili: 'bg-[#E6EFE7] text-[#366444]',
    },
  ]

  return (
    <section aria-label="Kitaplık özeti" className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
      {istatistikler.map((oge) => (
        <div
          key={oge.etiket}
          className="bg-[#FFFDF9] border border-[#E6DCCB] rounded-2xl p-4 sm:p-5 shadow-[0_1px_2px_rgba(53,44,36,0.04)] flex flex-col justify-between gap-2"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs sm:text-sm font-medium text-[#766757]">{oge.etiket}</span>
            <span
              className={`inline-flex items-center justify-center w-6 h-6 rounded-full ${oge.rozetStili}`}
              aria-hidden="true"
            >
              <span className={`w-2 h-2 rounded-full ${oge.noktaStili}`} />
            </span>
          </div>
          <p className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#352C24]">
            {oge.deger}
          </p>
        </div>
      ))}
    </section>
  )
}

export default StatsBar
