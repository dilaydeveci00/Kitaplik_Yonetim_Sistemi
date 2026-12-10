/**
 * Kitap veri yapısını (Interface) ve ilgili sabit tanımlamaları barındırır.
 *
 * @typedef {'Okunacak' | 'Okunuyor' | 'Okundu'} OkumaDurumu
 *
 * @typedef {Object} Kitap
 * @property {string} id - Kitaba ait benzersiz kimlik
 * @property {string} kitapAdi - Kitap adı
 * @property {string} yazar - Yazar adı
 * @property {string} kategori - Kitap kategorisi
 * @property {number} yayinYili - Yayın yılı
 * @property {string} aciklama - Kitap açıklaması veya kişisel not
 * @property {OkumaDurumu} okumaDurumu - Okuma durumu
 * @property {string} olusturmaTarihi - Oluşturulma tarihi (ISO formatı)
 */

export const DEPOLAMA_ANAHTARI = 'library_books'

export const OKUMA_DURUMLARI = {
  OKUNACAK: 'Okunacak',
  OKUNUYOR: 'Okunuyor',
  OKUNDU: 'Okundu',
}

export const OKUMA_DURUM_LISTESI = [
  OKUMA_DURUMLARI.OKUNACAK,
  OKUMA_DURUMLARI.OKUNUYOR,
  OKUMA_DURUMLARI.OKUNDU,
]

export const KITAP_KATEGORILERI = [
  'Roman',
  'Bilim',
  'Tarih',
  'Felsefe',
  'Kişisel Gelişim',
  'Fantastik',
  'Biyografi',
  'Teknoloji',
  'Diğer',
]

/**
 * Yeni kitap formu için varsayılan boş kitap şablonu üretir.
 */
export function bosKitapOlustur() {
  return {
    kitapAdi: '',
    yazar: '',
    kategori: KITAP_KATEGORILERI[0],
    yayinYili: '',
    aciklama: '',
    okumaDurumu: OKUMA_DURUMLARI.OKUNACAK,
  }
}
