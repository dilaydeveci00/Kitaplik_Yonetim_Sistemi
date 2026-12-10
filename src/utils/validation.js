import { KITAP_KATEGORILERI, OKUMA_DURUM_LISTESI } from '../Interfaces/BookInterface.js'

const EN_KUCUK_YAYIN_YILI = 1000

/**
 * Kitap ekleme ve güncelleme formu için alan doğrulaması yapar.
 * @returns {{ gecerliMi: boolean, hatalar: Record<string, string> }}
 */
export function kitapFormunuDogrula(formVerisi) {
  const hatalar = {}
  const guncelYil = new Date().getFullYear()

  const temizKitapAdi = String(formVerisi.kitapAdi ?? '').trim()
  const temizYazar = String(formVerisi.yazar ?? '').trim()
  const kategori = String(formVerisi.kategori ?? '').trim()
  const hamYil = String(formVerisi.yayinYili ?? '').trim()
  const okumaDurumu = String(formVerisi.okumaDurumu ?? '').trim()

  if (!temizKitapAdi) {
    hatalar.kitapAdi = 'Kitap adı zorunludur.'
  } else if (temizKitapAdi.length < 2) {
    hatalar.kitapAdi = 'Kitap adı en az 2 karakter olmalıdır.'
  }

  if (!temizYazar) {
    hatalar.yazar = 'Yazar adı zorunludur.'
  } else if (temizYazar.length < 2) {
    hatalar.yazar = 'Yazar adı en az 2 karakter olmalıdır.'
  }

  if (!kategori || !KITAP_KATEGORILERI.includes(kategori)) {
    hatalar.kategori = 'Lütfen geçerli bir kategori seçin.'
  }

  if (!hamYil) {
    hatalar.yayinYili = 'Yayın yılı zorunludur.'
  } else if (!/^\d+$/.test(hamYil)) {
    hatalar.yayinYili = 'Yayın yılı yalnızca rakamlardan oluşmalıdır.'
  } else {
    const sayisalYil = Number(hamYil)
    if (sayisalYil < EN_KUCUK_YAYIN_YILI || sayisalYil > guncelYil) {
      hatalar.yayinYili = `Yayın yılı ${EN_KUCUK_YAYIN_YILI} ile ${guncelYil} arasında olmalıdır.`
    }
  }

  if (!OKUMA_DURUM_LISTESI.includes(okumaDurumu)) {
    hatalar.okumaDurumu = 'Lütfen geçerli bir okuma durumu seçin.'
  }

  return {
    gecerliMi: Object.keys(hatalar).length === 0,
    hatalar,
  }
}

/**
 * Yeni kitap kayıtları için benzersiz kimlik üretir.
 */
export function kitapKimligiOlustur() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `kitap-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}
