import { useEffect } from 'react'

/**
 * Silme onay penceresi (DeleteConfirmModal) bileşeni.
 * Kitap silme işleminden önce kullanıcıdan açık onay alır.
 */
function DeleteConfirmModal({ kitap, onIptal, onOnayla }) {
  useEffect(() => {
    if (!kitap) return
    const tusBasildiginda = (olay) => {
      if (olay.key === 'Escape') {
        onIptal()
      }
    }
    window.addEventListener('keydown', tusBasildiginda)
    return () => window.removeEventListener('keydown', tusBasildiginda)
  }, [kitap, onIptal])

  if (!kitap) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C241D]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="silme-onay-baslik"
      onMouseDown={(olay) => {
        if (olay.target === olay.currentTarget) {
          onIptal()
        }
      }}
    >
      <div className="bg-[#FFFDF9] border border-[#E6DCCB] rounded-2xl shadow-xl w-full max-w-md p-6">
        <div className="flex items-start gap-3.5">
          <div
            className="w-10 h-10 rounded-xl bg-[#FBF0ED] border border-[#F0D5CE] text-[#B34A3C] flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
              />
            </svg>
          </div>

          <div className="space-y-1.5">
            <h2
              id="silme-onay-baslik"
              className="font-serif-display text-lg font-semibold text-[#352C24]"
            >
              Kitabı Silmek İstiyor musunuz?
            </h2>
            <p className="text-sm text-[#6E6052] leading-relaxed">
              <span className="font-semibold text-[#352C24]">“{kitap.kitapAdi}”</span> adlı kitap
              kitaplığınızdan kalıcı olarak kaldırılacaktır.
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onIptal}
            className="px-4 py-2 rounded-xl text-sm font-medium text-[#5C4E41] bg-[#F3ECE1] hover:bg-[#E7DCCB] transition-colors"
          >
            Vazgeç
          </button>
          <button
            type="button"
            onClick={() => onOnayla(kitap.id)}
            className="px-4 py-2 rounded-xl text-sm font-medium text-[#FFFDF9] bg-[#B34A3C] hover:bg-[#993B2F] transition-colors shadow-xs"
          >
            Evet, Sil
          </button>
        </div>
      </div>
    </div>
  )
}

export default DeleteConfirmModal
