import BookCard from './BookCard'

/**
 * Kitap listesi (BookList) bileşeni.
 * Kitap kartlarını responsive ızgara düzeninde listeler, kayıt yokken boş durum mesajı gösterir.
 */
function BookList({
  kitaplar = [],
  toplamKitapSayisi = 0,
  seciliDurum = 'Tümü',
  onDuzenle,
  onSil,
  onEkleTikla,
  onFiltreyiSifirla,
}) {
  if (kitaplar.length === 0) {
    const filtrelenmisMi = seciliDurum !== 'Tümü' && toplamKitapSayisi > 0

    return (
      <section
        aria-label="Kitap listesi"
        className="bg-[#FFFDF9] border border-dashed border-[#D9CBB6] rounded-2xl p-10 sm:p-14 text-center"
      >
        <div
          className="w-14 h-14 mx-auto rounded-2xl bg-[#F3ECE1] text-[#8C6D4F] flex items-center justify-center mb-4"
          aria-hidden="true"
        >
          <svg
            className="w-7 h-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
            />
          </svg>
        </div>
        <h2 className="font-serif-display text-lg font-semibold text-[#352C24]">
          {filtrelenmisMi
            ? `"${seciliDurum}" durumunda kitap bulunamadı`
            : 'Kitaplığınızda henüz kayıtlı kitap yok'}
        </h2>
        <p className="mt-1.5 text-sm text-[#7D6E5D] max-w-md mx-auto">
          {filtrelenmisMi
            ? 'Tüm kitaplarınızı görmek için filtreyi temizleyebilir veya yeni bir kitap ekleyebilirsiniz.'
            : 'İlk kitabınızı ekleyerek kişisel kitaplık arşivinizi oluşturmaya başlayabilirsiniz.'}
        </p>
        <div className="mt-5 flex items-center justify-center flex-wrap gap-2.5">
          {filtrelenmisMi && onFiltreyiSifirla && (
            <button
              type="button"
              onClick={onFiltreyiSifirla}
              className="px-4 py-2.5 rounded-xl bg-[#F3ECE1] hover:bg-[#E7DCCB] text-[#5C4E41] text-sm font-medium transition-colors"
            >
              Tüm Kitapları Göster
            </button>
          )}
          <button
            type="button"
            onClick={onEkleTikla}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#7C5E42] hover:bg-[#664C34] text-[#FFFDF9] text-sm font-medium transition-colors"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Yeni Kitap Ekle
          </button>
        </div>
      </section>
    )
  }

  return (
    <section
      aria-label="Kitap listesi"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
    >
      {kitaplar.map((kitap) => (
        <BookCard key={kitap.id} kitap={kitap} onDuzenle={onDuzenle} onSil={onSil} />
      ))}
    </section>
  )
}

export default BookList
