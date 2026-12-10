import { useEffect, useState } from 'react'
import Header from '../Components/Header'
import StatsBar from '../Components/StatsBar'
import StatusFilter from '../Components/StatusFilter'
import BookList from '../Components/BookList'
import BookFormModal from '../Components/BookFormModal'
import DeleteConfirmModal from '../Components/DeleteConfirmModal'
import Notification from '../Components/Notification'
import { kitaplariKaydet, kitaplariYukle } from '../utils/storage'
import { kitapFormunuDogrula, kitapKimligiOlustur } from '../utils/validation'

/**
 * Ana kitaplık yönetim sayfası (LibraryPage).
 * CREATE, READ, UPDATE, DELETE işlemlerini ve LocalStorage senkronizasyonunu yönetir.
 */
function LibraryPage() {
  const [kitaplar, setKitaplar] = useState(() => kitaplariYukle())
  const [seciliDurum, setSeciliDurum] = useState('Tümü')
  const [formAcikMi, setFormAcikMi] = useState(false)
  const [duzenlenenKitap, setDuzenlenenKitap] = useState(null)
  const [formHatalari, setFormHatalari] = useState({})
  const [silinecekKitap, setSilinecekKitap] = useState(null)
  const [bildirim, setBildirim] = useState(null)

  // Kitap listesi her değiştiğinde LocalStorage ile senkronize et
  useEffect(() => {
    kitaplariKaydet(kitaplar)
  }, [kitaplar])

  // Bildirim mesajını belirli süre sonunda otomatik kapat
  useEffect(() => {
    if (!bildirim) return
    const zamanlayici = window.setTimeout(() => {
      setBildirim(null)
    }, 3500)
    return () => window.clearTimeout(zamanlayici)
  }, [bildirim])

  const filtrelenmisKitaplar =
    seciliDurum === 'Tümü'
      ? kitaplar
      : kitaplar.filter((kitap) => kitap.okumaDurumu === seciliDurum)

  const bildirimGoster = (mesaj, tur = 'basari') => {
    setBildirim({ mesaj, tur })
  }

  const eklemeFormunuAc = () => {
    setDuzenlenenKitap(null)
    setFormHatalari({})
    setFormAcikMi(true)
  }

  const duzenlemeFormunuAc = (kitap) => {
    setDuzenlenenKitap(kitap)
    setFormHatalari({})
    setFormAcikMi(true)
  }

  const formuKapat = () => {
    setFormAcikMi(false)
    setDuzenlenenKitap(null)
    setFormHatalari({})
  }

  const alanHatasiniTemizle = (alanAdi) => {
    setFormHatalari((onceki) => {
      if (!onceki[alanAdi]) return onceki
      const yeniHatalar = { ...onceki }
      delete yeniHatalar[alanAdi]
      return yeniHatalar
    })
  }

  // CREATE (Ekleme) ve UPDATE (Güncelleme) işlemi
  const formuGonder = (formVerisi) => {
    const { gecerliMi, hatalar } = kitapFormunuDogrula(formVerisi)
    if (!gecerliMi) {
      setFormHatalari(hatalar)
      return
    }

    const duzenlenmisKitapVerisi = {
      kitapAdi: formVerisi.kitapAdi.trim(),
      yazar: formVerisi.yazar.trim(),
      kategori: formVerisi.kategori,
      yayinYili: Number(String(formVerisi.yayinYili).trim()),
      aciklama: String(formVerisi.aciklama ?? '').trim(),
      okumaDurumu: formVerisi.okumaDurumu,
    }

    if (duzenlenenKitap) {
      setKitaplar((oncekiKitaplar) =>
        oncekiKitaplar.map((kayit) =>
          kayit.id === duzenlenenKitap.id ? { ...kayit, ...duzenlenmisKitapVerisi } : kayit
        )
      )
      bildirimGoster(`“${duzenlenmisKitapVerisi.kitapAdi}” başarıyla güncellendi.`, 'basari')
    } else {
      const yeniKitap = {
        id: kitapKimligiOlustur(),
        ...duzenlenmisKitapVerisi,
        olusturmaTarihi: new Date().toISOString(),
      }
      setKitaplar((oncekiKitaplar) => [yeniKitap, ...oncekiKitaplar])
      if (seciliDurum !== 'Tümü' && seciliDurum !== yeniKitap.okumaDurumu) {
        setSeciliDurum('Tümü')
      }
      bildirimGoster(`“${yeniKitap.kitapAdi}” kitaplığınıza eklendi.`, 'basari')
    }

    formuKapat()
  }

  // DELETE (Silme) işlemi
  const kitabiSilOnayla = (kitapId) => {
    const hedefKitap = kitaplar.find((kayit) => kayit.id === kitapId)
    setKitaplar((oncekiKitaplar) => oncekiKitaplar.filter((kayit) => kayit.id !== kitapId))
    setSilinecekKitap(null)

    if (hedefKitap) {
      bildirimGoster(`“${hedefKitap.kitapAdi}” kitaplığınızdan silindi.`, 'uyari')
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#352C24] flex flex-col">
      <Header onEkleTikla={eklemeFormunuAc} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        <StatsBar kitaplar={kitaplar} />

        <StatusFilter
          seciliDurum={seciliDurum}
          onDurumDegistir={setSeciliDurum}
          kitaplar={kitaplar}
          filtrelenmisSayi={filtrelenmisKitaplar.length}
        />

        <BookList
          kitaplar={filtrelenmisKitaplar}
          toplamKitapSayisi={kitaplar.length}
          seciliDurum={seciliDurum}
          onDuzenle={duzenlemeFormunuAc}
          onSil={(kitap) => setSilinecekKitap(kitap)}
          onEkleTikla={eklemeFormunuAc}
          onFiltreyiSifirla={() => setSeciliDurum('Tümü')}
        />
      </main>

      <footer className="border-t border-[#E6DCCB] bg-[#FFFDF9]/70 py-4 text-center text-xs text-[#8E7F6F]">
        Kitaplık Yönetim Sistemi • Kişisel Okuma Arşivi
      </footer>

      <BookFormModal
        acikMi={formAcikMi}
        duzenlenenKitap={duzenlenenKitap}
        onKapat={formuKapat}
        onGonder={formuGonder}
        hatalar={formHatalari}
        onHataTemizle={alanHatasiniTemizle}
      />

      <DeleteConfirmModal
        kitap={silinecekKitap}
        onIptal={() => setSilinecekKitap(null)}
        onOnayla={kitabiSilOnayla}
      />

      <Notification bildirim={bildirim} onKapat={() => setBildirim(null)} />
    </div>
  )
}

export default LibraryPage
