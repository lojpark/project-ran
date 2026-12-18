import { useEffect, useRef, useState } from 'react'
import { readBabyPhotos, writeBabyPhoto, removeBabyPhoto } from '../utils/babyPhotos'
import { babyMemories, defaultBabyPhotos } from '../assets/babyImages'

type Photo = { src: string; name: string; isLocal?: boolean }
const months = Array.from({ length: 10 }, (_, index) => index + 1)

export function BabyAlbum() {
  const [photos, setPhotos] = useState<Record<number, Photo>>(() => ({ ...defaultBabyPhotos }))
  const [loading, setLoading] = useState(true)
  const [busyMonth, setBusyMonth] = useState<number | null>(null)
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const uploadMonth = useRef(1)
  const inputRef = useRef<HTMLInputElement>(null)
  const viewerRef = useRef<HTMLDialogElement>(null)
  const urls = useRef(new Set<string>())
  const mounted = useRef(false)

  useEffect(() => {
    mounted.current = true
    let cancelled = false
    const activeUrls = urls.current
    readBabyPhotos().then(records => {
      if (cancelled) return
      const loaded: Record<number, Photo> = {}
      records.forEach(record => {
        const src = URL.createObjectURL(record.file)
        activeUrls.add(src)
        loaded[record.month] = { src, name: record.name, isLocal: true }
      })
      setPhotos({ ...defaultBabyPhotos, ...loaded })
    }).catch(() => {
      if (!cancelled) setError('저장된 사진을 불러오지 못했어요. 이 브라우저의 저장 설정을 확인해주세요.')
    }).finally(() => {
      if (!cancelled) setLoading(false)
    })
    return () => {
      cancelled = true
      mounted.current = false
      activeUrls.forEach(src => URL.revokeObjectURL(src))
      activeUrls.clear()
    }
  }, [])

  const choosePhoto = (month: number) => {
    uploadMonth.current = month
    inputRef.current?.click()
  }

  const uploadPhoto = async (file: File, month: number) => {
    setError('')
    setMessage('')
    if (!/^image\/(jpeg|png|webp|avif|gif)$/.test(file.type)) {
      setError('JPG, PNG, WebP, AVIF 또는 GIF 사진을 선택해주세요.')
      return
    }
    setBusyMonth(month)
    const src = URL.createObjectURL(file)
    let saved = false
    try {
      const image = new Image()
      image.src = src
      await image.decode()
      if (!mounted.current) return
      await writeBabyPhoto(month, file)
      if (!mounted.current) return
      const previous = photos[month]?.src
      if (previous && urls.current.has(previous)) { URL.revokeObjectURL(previous); urls.current.delete(previous) }
      urls.current.add(src)
      saved = true
      setPhotos(current => ({ ...current, [month]: { src, name: file.name, isLocal: true } }))
      setMessage(`${month}개월 사진을 저장했어요.`)
    } catch {
      if (mounted.current) setError('사진을 열거나 저장하지 못했어요. 파일 형식과 브라우저의 저장 공간을 확인한 뒤 다시 시도해주세요.')
    } finally {
      if (!saved) URL.revokeObjectURL(src)
      if (mounted.current) setBusyMonth(null)
    }
  }

  const deletePhoto = async (month: number) => {
    setBusyMonth(month)
    setError('')
    try {
      await removeBabyPhoto(month)
      if (!mounted.current) return
      const previous = photos[month]?.src
      if (previous && urls.current.has(previous)) { URL.revokeObjectURL(previous); urls.current.delete(previous) }
      setPhotos(current => {
        const next = { ...current }
        if (defaultBabyPhotos[month]) next[month] = defaultBabyPhotos[month]
        else delete next[month]
        return next
      })
      setMessage(defaultBabyPhotos[month] ? `${month}개월 기본 사진으로 복원했어요.` : `${month}개월 사진을 삭제했어요.`)
      requestAnimationFrame(() => document.getElementById(`baby-photo-${month}`)?.focus())
    } catch {
      if (mounted.current) setError('사진을 삭제하지 못했어요. 잠시 후 다시 시도해주세요.')
    } finally {
      if (mounted.current) setBusyMonth(null)
    }
  }

  const available = months.filter(month => photos[month])
  const selectedIndex = selectedMonth === null ? -1 : available.indexOf(selectedMonth)
  const movePhoto = (direction: number) => {
    const next = available[selectedIndex + direction]
    if (next !== undefined) setSelectedMonth(next)
  }

  return (
    <section className="babyAlbum" id="baby-album" aria-labelledby="baby-album-title">
      <div className="babyAlbumInner">
        <header className="babyAlbumHeader">
          <h2 id="baby-album-title">HAENGBOK · 10 MONTHS</h2>
          <p>소중한 행복이와 함께하는 10달 동안의 기록</p>
        </header>
        <ol className="babyPhotoGrid" aria-label="행복이의 1개월부터 10개월까지 초음파 사진">
          {months.map(month => (
            <li className="babyPhotoCard" key={month}>
              <button
                className={`babyPhotoTile${photos[month] ? ' babyPhotoFilled' : ''}`}
                id={`baby-photo-${month}`}
                type="button"
                disabled={loading || busyMonth !== null}
                aria-label={`${month}개월 초음파 사진 ${photos[month] ? '크게 보기' : '추가'}`}
                onClick={() => {
                  if (photos[month]) { setSelectedMonth(month); viewerRef.current?.showModal() }
                  else choosePhoto(month)
                }}
              >
                {photos[month] ? <img src={photos[month].src} alt={`${month}개월 초음파 사진`} /> : (
                  <span className="babyPhotoPlaceholder">
                    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><rect x="5" y="7" width="22" height="19" rx="3" /><circle cx="12" cy="13" r="2" /><path d="m6 23 7-7 5 5 4-4 4 4 M16 3v8 M12 7h8" /></svg>
                    <span>{busyMonth === month ? '저장 중…' : loading ? '불러오는 중…' : '사진 추가'}</span>
                  </span>
                )}
              </button>
              <div className="babyPhotoDetails">
                <h3>{month}M</h3>
                <p>{babyMemories[month]}</p>
                <div className="babyPhotoFooter">
                  <span>{month * 4} Weeks</span>
                  {photos[month] && (
                    <div className="babyPhotoActions">
                      <button type="button" aria-label={`${month}개월 초음파 사진 변경`} disabled={busyMonth !== null} onClick={() => choosePhoto(month)}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m15 5 4 4M4 20l4-1L20 7l-4-4L4 15Z" /></svg>
                      </button>
                      {photos[month].isLocal && (
                        <button type="button" aria-label={defaultBabyPhotos[month] ? `${month}개월 기본 사진으로 복원` : `${month}개월 초음파 사진 삭제`} disabled={busyMonth !== null} onClick={() => void deletePhoto(month)}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                            {defaultBabyPhotos[month] ? <path d="M4 10a8 8 0 1 1 0 7M4 4v6h6" /> : <path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13M10 10v7M14 10v7" />}
                          </svg>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
        <p className="babyStorageNote">등록된 기본 사진은 모든 기기에서 볼 수 있어요. 화면에서 직접 추가·변경한 사진은 이 브라우저에만 저장됩니다.</p>
        {error && <p className="babyAlbumError" role="alert">{error}</p>}
        <span className="storyAnnouncement" role="status">{message}</span>
        <input ref={inputRef} className="babyFileInput" type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif" aria-label="초음파 사진 파일 선택" onChange={(event) => {
          const file = event.currentTarget.files?.[0]
          event.currentTarget.value = ''
          if (file) void uploadPhoto(file, uploadMonth.current)
        }} />
      </div>

      <dialog className="babyPhotoViewer" ref={viewerRef} aria-label="초음파 사진 크게 보기" onClose={() => setSelectedMonth(null)} onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          movePhoto(event.key === 'ArrowLeft' ? -1 : 1)
        }
      }}>
        <header>
          <h3>{selectedMonth}M · {(selectedMonth ?? 0) * 4} Weeks</h3>
          <button type="button" aria-label="초음파 사진 닫기" onClick={() => viewerRef.current?.close()}>×</button>
        </header>
        {selectedMonth !== null && photos[selectedMonth] && <img src={photos[selectedMonth].src} alt={`${selectedMonth}개월 초음파 사진 원본`} />}
        <footer>
          <button type="button" aria-label="이전 초음파 사진" disabled={selectedIndex <= 0} onClick={() => movePhoto(-1)}>← 이전</button>
          <span>{selectedIndex + 1} / {available.length}</span>
          <button type="button" aria-label="다음 초음파 사진" disabled={selectedIndex >= available.length - 1} onClick={() => movePhoto(1)}>다음 →</button>
        </footer>
      </dialog>
    </section>
  )
}
