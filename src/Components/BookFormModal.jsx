import { useEffect, useState } from 'react'
import {
  KITAP_KATEGORILERI,
  OKUMA_DURUM_LISTESI,
  bosKitapOlustur,
} from '../Interfaces/BookInterface'

function baslangicFormVerisiniHazirla(duzenlenenKitap) {
  if (!duzenlenenKitap) {
    return bosKitapOlustur()
  }
  return {
    kitapAdi: duzenlenenKitap.kitapAdi ?? '',
    yazar: duzenlenenKitap.yazar ?? '',
    kategori: duzenlenenKitap.kategori ?? KITAP_KATEGORILERI[0],
    yayinYili: duzenlenenKitap.yayinYili != null ? String(duzenlenenKitap.yayinYili) : '',
    aciklama: duzenlenenKitap.aciklama ?? '',
    okumaDurumu: duzenlenenKitap.okumaDurumu ?? OKUMA_DURUM_LISTESI[0],
  }
}

/**
 * Kitap ekleme ve düzenleme formu (BookFormModal) bileşeni.
 * CREATE ve UPDATE işlemleri için ortak, doğrulama destekli modal form arayüzü sunar.
 */
function BookFormModal({
  acikMi,
  duzenlenenKitap,
  onKapat,
  onGonder,
  hatalar = {},
  onHataTemizle,
}) {
  const [formVerisi, setFormVerisi] = useState(() =>
    baslangicFormVerisiniHazirla(duzenlenenKitap)
  )

  useEffect(() => {
    if (!acikMi) return
    setFormVerisi(baslangicFormVerisiniHazirla(duzenlenenKitap))
  }, [acikMi, duzenlenenKitap])

  useEffect(() => {
    if (!acikMi) return
    const tusBasildiginda = (olay) => {
      if (olay.key === 'Escape') {
        onKapat()
      }
    }
    window.addEventListener('keydown', tusBasildiginda)
    return () => window.removeEventListener('keydown', tusBasildiginda)
  }, [acikMi, onKapat])

  if (!acikMi) return null

  const duzenlemeModuMu = Boolean(duzenlenenKitap)

  const alanDegistiginde = (olay) => {
    const { name, value } = olay.target
    setFormVerisi((onceki) => ({ ...onceki, [name]: value }))
    if (hatalar[name] && onHataTemizle) {
      onHataTemizle(name)
    }
  }

  const durumSecildiginde = (durumSecenegi) => {
    setFormVerisi((onceki) => ({ ...onceki, okumaDurumu: durumSecenegi }))
    if (hatalar.okumaDurumu && onHataTemizle) {
      onHataTemizle('okumaDurumu')
    }
  }

  const formuTeslimEt = (olay) => {
    olay.preventDefault()
    onGonder(formVerisi)
  }

  const girdiSinifiniAl = (alanAdi) =>
    `w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border text-sm text-[#352C24] placeholder:text-[#A59788] focus:bg-[#FFFDF9] focus:outline-none focus:ring-2 transition-colors ${
      hatalar[alanAdi]
        ? 'border-[#C85A4B] focus:border-[#B34A3C] focus:ring-[#B34A3C]/20'
        : 'border-[#DFD3C0] focus:border-[#7C5E42] focus:ring-[#7C5E42]/20'
    }`

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C241D]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="kitap-form-baslik"
      onMouseDown={(olay) => {
        if (olay.target === olay.currentTarget) {
          onKapat()
        }
      }}
    >
      <div className="bg-[#FFFDF9] border border-[#E6DCCB] rounded-2xl shadow-xl w-full max-w-lg max-h-[92vh] overflow-y-auto">
        {/* Modal Üst Başlık */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#EFE7DA]">
          <div>
            <h2
              id="kitap-form-baslik"
              className="font-serif-display text-lg font-semibold text-[#352C24]"
            >
              {duzenlemeModuMu ? 'Kitap Bilgilerini Düzenle' : 'Yeni Kitap Ekle'}
            </h2>
            <p className="text-xs text-[#7D6E5D] mt-0.5">
              {duzenlemeModuMu
                ? 'Kitap bilgilerini güncelleyip kaydedebilirsiniz.'
                : 'Kitaplığınıza yeni bir eser eklemek için zorunlu alanları doldurun.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onKapat}
            aria-label="Formu kapat"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#7D6E5D] hover:text-[#352C24] hover:bg-[#F3ECE1] transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form Alanları */}
        <form onSubmit={formuTeslimEt} noValidate className="p-6 space-y-4">
          {/* Kitap Adı */}
          <div>
            <label htmlFor="kitap-adi" className="block text-sm font-medium text-[#4A3E33] mb-1.5">
              Kitap Adı <span className="text-[#B34A3C]">*</span>
            </label>
            <input
              id="kitap-adi"
              name="kitapAdi"
              type="text"
              value={formVerisi.kitapAdi}
              onChange={alanDegistiginde}
              aria-invalid={Boolean(hatalar.kitapAdi)}
              placeholder="Örn: Kürk Mantolu Madonna"
              className={girdiSinifiniAl('kitapAdi')}
            />
            {hatalar.kitapAdi && <p className="mt-1 text-xs text-[#B34A3C]">{hatalar.kitapAdi}</p>}
          </div>

          {/* Yazar */}
          <div>
            <label htmlFor="kitap-yazar" className="block text-sm font-medium text-[#4A3E33] mb-1.5">
              Yazar <span className="text-[#B34A3C]">*</span>
            </label>
            <input
              id="kitap-yazar"
              name="yazar"
              type="text"
              value={formVerisi.yazar}
              onChange={alanDegistiginde}
              aria-invalid={Boolean(hatalar.yazar)}
              placeholder="Örn: Sabahattin Ali"
              className={girdiSinifiniAl('yazar')}
            />
            {hatalar.yazar && <p className="mt-1 text-xs text-[#B34A3C]">{hatalar.yazar}</p>}
          </div>

          {/* Kategori ve Yayın Yılı */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="kitap-kategori" className="block text-sm font-medium text-[#4A3E33] mb-1.5">
                Kategori <span className="text-[#B34A3C]">*</span>
              </label>
              <select
                id="kitap-kategori"
                name="kategori"
                value={formVerisi.kategori}
                onChange={alanDegistiginde}
                aria-invalid={Boolean(hatalar.kategori)}
                className={girdiSinifiniAl('kategori')}
              >
                {KITAP_KATEGORILERI.map((kategoriSecenegi) => (
                  <option key={kategoriSecenegi} value={kategoriSecenegi}>
                    {kategoriSecenegi}
                  </option>
                ))}
              </select>
              {hatalar.kategori && <p className="mt-1 text-xs text-[#B34A3C]">{hatalar.kategori}</p>}
            </div>

            <div>
              <label htmlFor="kitap-yil" className="block text-sm font-medium text-[#4A3E33] mb-1.5">
                Yayın Yılı <span className="text-[#B34A3C]">*</span>
              </label>
              <input
                id="kitap-yil"
                name="yayinYili"
                type="number"
                inputMode="numeric"
                value={formVerisi.yayinYili}
                onChange={alanDegistiginde}
                aria-invalid={Boolean(hatalar.yayinYili)}
                placeholder="Örn: 1943"
                className={girdiSinifiniAl('yayinYili')}
              />
              {hatalar.yayinYili && (
                <p className="mt-1 text-xs text-[#B34A3C]">{hatalar.yayinYili}</p>
              )}
            </div>
          </div>

          {/* Okuma Durumu Seçimi */}
          <div>
            <span className="block text-sm font-medium text-[#4A3E33] mb-1.5">
              Okuma Durumu <span className="text-[#B34A3C]">*</span>
            </span>
            <div className="grid grid-cols-3 gap-2">
              {OKUMA_DURUM_LISTESI.map((durumSecenegi) => {
                const seciliMi = formVerisi.okumaDurumu === durumSecenegi
                return (
                  <button
                    key={durumSecenegi}
                    type="button"
                    onClick={() => durumSecildiginde(durumSecenegi)}
                    className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors ${
                      seciliMi
                        ? 'bg-[#7C5E42] text-[#FFFDF9] border-[#7C5E42]'
                        : 'bg-[#FAF7F2] text-[#5C4E41] border-[#DFD3C0] hover:bg-[#EFE7DA]'
                    }`}
                  >
                    {durumSecenegi}
                  </button>
                )
              })}
            </div>
            {hatalar.okumaDurumu && (
              <p className="mt-1 text-xs text-[#B34A3C]">{hatalar.okumaDurumu}</p>
            )}
          </div>

          {/* Kitap Açıklaması */}
          <div>
            <label
              htmlFor="kitap-aciklama"
              className="block text-sm font-medium text-[#4A3E33] mb-1.5"
            >
              Kitap Açıklaması <span className="text-xs font-normal text-[#8E7F6F]">(Opsiyonel)</span>
            </label>
            <textarea
              id="kitap-aciklama"
              name="aciklama"
              rows={3}
              value={formVerisi.aciklama}
              onChange={alanDegistiginde}
              placeholder="Kitap hakkında kısa bir özet veya kişisel notunuz..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#DFD3C0] text-sm text-[#352C24] placeholder:text-[#A59788] focus:bg-[#FFFDF9] focus:outline-none focus:border-[#7C5E42] focus:ring-2 focus:ring-[#7C5E42]/20 transition-colors resize-none"
            />
          </div>

          {/* Alt Butonlar */}
          <div className="pt-3 border-t border-[#EFE7DA] flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onKapat}
              className="px-4 py-2.5 rounded-xl text-sm font-medium text-[#5C4E41] bg-[#F3ECE1] hover:bg-[#E7DCCB] transition-colors"
            >
              İptal
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl text-sm font-medium text-[#FFFDF9] bg-[#7C5E42] hover:bg-[#664C34] transition-colors shadow-xs"
            >
              {duzenlemeModuMu ? 'Değişiklikleri Kaydet' : 'Kitabı Ekle'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default BookFormModal
