# Kitaplık Yönetim Sistemi (Personal Library Management System)

Kullanıcıların kişisel kitaplıklarını dijital ortamda kolayca yönetebilmelerini sağlayan, **React**, **Vite** ve **Tailwind CSS** ile geliştirilmiş modern ve responsive bir frontend web uygulamasıdır. Tüm kitap kayıtları tarayıcının **LocalStorage** belleğinde kalıcı olarak saklanır.

## Canlı Demo

- **Netlify Yayını:** https://kitaplik-yonetim-sistemi.netlify.app/
- **GitHub Deposu:** https://github.com/dilaydeveci00/Kitaplik_Yonetim_Sistemi

---

## Projenin Amacı

Bu uygulama, herhangi bir harici veritabanı veya arka uç (backend) sunucusuna ihtiyaç duymadan kullanıcıların kendi okuma arşivlerini düzenli bir şekilde takip edebilmelerini hedefler. JavaScript Web Geliştirme eğitim programının final projesi olarak geliştirilmiştir.

---

## Ekran Görüntüleri

### Ana Ekran (Masaüstü)
![Ana Ekran](./screenshots/ana-ekran.png)

### Yeni Kitap Ekleme Formu
![Yeni Kitap Ekleme Formu](./screenshots/kitap-ekle-formu.png)

### Mobil Görünüm
<img src="./screenshots/mobil-gorunum.png" alt="Mobil Görünüm" width="320" />

---

## Temel Özellikler

- **Kitap Ekleme (CREATE):** Kitap adı, yazar, kategori, yayın yılı, okuma durumu ve açıklama alanlarıyla yeni kitap ekleme; zorunlu alan ve geçerli yıl doğrulaması.
- **Kitap Listeleme (READ):** Eklenen kitapları soft bej temalı düzenli kartlar halinde görüntüleme; kayıt yokken yönlendirici boş durum ekranı.
- **Kitap Güncelleme (UPDATE):** Mevcut kitap bilgilerini ve okuma durumunu önceden doldurulmuş düzenleme penceresiyle anında güncelleme.
- **Kitap Silme (DELETE):** Yanlışlıkla silmeleri önleyen onay penceresi ile güvenli kitap silme.
- **Okuma Durumu Filtresi & Özet İstatistikler:** `Tümü`, `Okunacak`, `Okunuyor` ve `Okundu` sekmeleriyle hızlı filtreleme ve anlık kitap sayısı takibi.
- **Kalıcı Veri Saklama (LocalStorage):** Sayfa yenilendiğinde veya tarayıcı kapatılıp açıldığında kitap kayıtları korunur.
- **Responsive Tasarım:** Mobil, tablet ve masaüstü ekranlara uyumlu arayüz.

---

## Kullanılan Teknolojiler

- **HTML5 & CSS3**
- **JavaScript (ES6+)**
- **ReactJS** (`^19.3.1`)
- **Vite** (`^8.4.2`)
- **Tailwind CSS** (`^4.3.5` + `@tailwindcss/vite`)
- **LocalStorage API**
- **Git & GitHub**
- **Netlify**

---

## Proje Dosya Yapısı

```text
screenshots/
├── ana-ekran.png               # Masaüstü ana ekran görüntüsü
├── kitap-ekle-formu.png        # Kitap ekleme / düzenleme penceresi
└── mobil-gorunum.png           # Mobil responsive görünüm
src/
├── Components/
│   ├── Header.jsx              # Üst başlık ve yeni kitap ekleme aksiyonu
│   ├── StatsBar.jsx            # Toplam ve duruma göre kitap istatistikleri
│   ├── StatusFilter.jsx        # Okuma durumu filtreleme sekmeleri
│   ├── BookList.jsx            # Responsive kitap listesi ve boş durum ekranı
│   ├── BookCard.jsx            # Tekil kitap kartı (Düzenle / Sil aksiyonları)
│   ├── BookFormModal.jsx       # Kitap ekleme ve düzenleme formu
│   ├── DeleteConfirmModal.jsx  # Silme onay penceresi
│   └── Notification.jsx        # İşlem geri bildirim bildirimi
├── Pages/
│   └── LibraryPage.jsx         # Ana kitaplık yönetim sayfası (CRUD & state)
├── Interfaces/
│   └── BookInterface.js        # Kitap veri modeli, kategori ve durum sabitleri
├── utils/
│   ├── storage.js              # LocalStorage okuma ve yazma yardımcıları
│   └── validation.js           # Form doğrulama ve benzersiz kimlik üretici
├── App.jsx
├── main.jsx
└── index.css
```

---

## Kurulum ve Çalıştırma

Projeyi yerel bilgisayarınızda çalıştırmak için **Node.js** ve **npm** kurulu olmalıdır.

1. Depoyu bilgisayarınıza klonlayın:
   ```bash
   git clone https://github.com/dilaydeveci00/Kitaplik_Yonetim_Sistemi.git
   cd Kitaplik_Yonetim_Sistemi
   ```

2. Gerekli bağımlılıkları yükleyin:
   ```bash
   npm install
   ```

3. Geliştirme sunucusunu başlatın:
   ```bash
   npm run dev
   ```

4. Üretim (production) derlemesi almak için:
   ```bash
   npm run build
   ```
