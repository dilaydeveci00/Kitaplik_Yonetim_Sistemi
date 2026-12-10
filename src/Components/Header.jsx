/**
 * Üst başlık (Header) bileşeni.
 * Uygulama markasını ve "Yeni Kitap Ekle" aksiyon butonunu sunar.
 */
function Header({ onEkleTikla }) {
  return (
    <header className="sticky top-0 z-30 bg-[#FFFDF9]/90 backdrop-blur-md border-b border-[#E6DCCB]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <div
            className="w-10 h-10 rounded-xl bg-[#EFE6D7] border border-[#E2D5C0] flex items-center justify-center shrink-0 text-[#7C5E42]"
            aria-hidden="true"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
              />
            </svg>
          </div>
          <div className="min-w-0">
            <h1 className="font-serif-display text-lg sm:text-xl font-semibold text-[#352C24] tracking-tight truncate">
              Kitaplık Yönetim Sistemi
            </h1>
            <p className="text-xs sm:text-sm text-[#7D6E5D] truncate">
              Kişisel okuma arşiviniz ve takip panonuz
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onEkleTikla}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#7C5E42] hover:bg-[#664C34] active:bg-[#57402B] text-[#FFFDF9] text-sm font-medium shadow-sm transition-colors shrink-0 focus:outline-none focus:ring-2 focus:ring-[#7C5E42]/40 focus:ring-offset-2 focus:ring-offset-[#FFFDF9]"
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
          <span>Yeni Kitap Ekle</span>
        </button>
      </div>
    </header>
  )
}

export default Header
