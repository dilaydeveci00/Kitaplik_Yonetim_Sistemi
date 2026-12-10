import {
  DEPOLAMA_ANAHTARI,
  KITAP_KATEGORILERI,
  OKUMA_DURUMLARI,
} from '../Interfaces/BookInterface.js'

/**
 * Kaydedilmiş bir kitap nesnesini güncel Türkçe alan şemasına uyarlar.
 */
function kitabiNormalizeEt(kayit) {
  if (!kayit || typeof kayit !== 'object') return null

  const id = typeof kayit.id === 'string' ? kayit.id : null
  const kitapAdi = typeof kayit.kitapAdi === 'string' ? kayit.kitapAdi : kayit.title
  const yazar = typeof kayit.yazar === 'string' ? kayit.yazar : kayit.author

  if (!id || typeof kitapAdi !== 'string' || typeof yazar !== 'string') {
    return null
  }

  const hamYil = Number(kayit.yayinYili ?? kayit.publishYear)
  const yayinYili = Number.isFinite(hamYil) && hamYil > 0 ? hamYil : ''

  return {
    id,
    kitapAdi,
    yazar,
    kategori: kayit.kategori ?? kayit.category ?? KITAP_KATEGORILERI[0],
    yayinYili,
    aciklama: String(kayit.aciklama ?? kayit.description ?? ''),
    okumaDurumu: kayit.okumaDurumu ?? kayit.status ?? OKUMA_DURUMLARI.OKUNACAK,
    olusturmaTarihi: kayit.olusturmaTarihi ?? kayit.createdAt ?? new Date().toISOString(),
  }
}

/**
 * LocalStorage'dan kayıtlı kitap listesini güvenli şekilde okur.
 * Veri yoksa veya bozuksa boş dizi döner.
 */
export function kitaplariYukle() {
  try {
    const hamVeri = window.localStorage.getItem(DEPOLAMA_ANAHTARI)
    if (!hamVeri) return []

    const cozumlenen = JSON.parse(hamVeri)
    if (!Array.isArray(cozumlenen)) return []

    return cozumlenen.map(kitabiNormalizeEt).filter(Boolean)
  } catch (hata) {
    console.error('LocalStorage okuma hatası:', hata)
    return []
  }
}

/**
 * Güncel kitap listesini LocalStorage'a kaydeder.
 * @returns {boolean} Kaydetme işleminin başarı durumu
 */
export function kitaplariKaydet(kitaplar) {
  try {
    window.localStorage.setItem(DEPOLAMA_ANAHTARI, JSON.stringify(kitaplar))
    return true
  } catch (hata) {
    console.error('LocalStorage yazma hatası:', hata)
    return false
  }
}
