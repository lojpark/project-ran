import { useRef, useState } from 'react'
import { placeholderImages } from '../assets/placeholderImages'

type Panel = 'album' | 'timeline' | 'about' | 'search'

const titles: Record<Panel, string> = {
  album: '월별 앨범',
  timeline: '열두 달의 기록',
  about: 'HYERAN&BBOMI',
  search: '추억 찾기',
}

export function SiteHeader({ activePage }: { activePage?: 'home' | 'album' }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [panel, setPanel] = useState<Panel | null>(null)
  const [query, setQuery] = useState('')
  const homeHref = activePage === 'home' ? '#home' : './#home'

  const openPanel = (next: Panel) => {
    setPanel(next)
    setQuery('')
    dialogRef.current?.showModal()
  }

  const results = placeholderImages.filter((banner, index) => {
    if (panel !== 'search') return true
    const searchable = [
      `${index + 1}월`, String(index + 1).padStart(2, '0'),
      banner.caption?.title, banner.caption?.subtitle,
      banner.caption?.description, banner.story?.memo,
    ].join(' ').toLowerCase()
    return searchable.includes(query.trim().toLowerCase())
  })

  return (
    <>
      <header className="siteHeader">
        <div className="siteHeaderInner">
          <a className="siteBrand" href={homeHref} aria-label="HYERAN&BBOMI 홈으로">HYERAN<span>&amp;</span>BBOMI</a>
          <nav className="siteNav" aria-label="메인 메뉴">
            <a href={homeHref} aria-current={activePage === 'home' ? 'page' : undefined}>Home</a>
            <button type="button" aria-current={activePage === 'album' ? 'page' : undefined} aria-haspopup="dialog" onClick={() => openPanel('album')}>Album</button>
            <button type="button" aria-haspopup="dialog" onClick={() => openPanel('timeline')}>Timeline</button>
            <button type="button" aria-haspopup="dialog" onClick={() => openPanel('about')}>About</button>
          </nav>
          <button className="siteSearch" type="button" aria-label="추억 검색" aria-haspopup="dialog" onClick={() => openPanel('search')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m15.5 15.5 4.5 4.5" />
            </svg>
          </button>
        </div>
      </header>

      <dialog className="sitePanel" ref={dialogRef} onClose={() => setPanel(null)} aria-labelledby="site-panel-title" onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close()
      }}>
        <div className="sitePanelContent">
          <div className="sitePanelHeading">
            <h2 id="site-panel-title">{panel ? titles[panel] : ''}</h2>
            <button type="button" className="sitePanelClose" aria-label="닫기" onClick={() => dialogRef.current?.close()}>×</button>
          </div>

          {panel === 'about' ? (
            <p className="siteAboutText">열두 달의 일상과 소중한 순간을 모은 우리의 앨범입니다.<br />사진과 함께 남긴 이야기를 한 달씩 꺼내보세요.</p>
          ) : panel && (
            <>
              {panel === 'search' && (
                <input className="siteSearchInput" type="search" aria-label="추억 검색어" placeholder="월 이름이나 기억나는 문구를 입력하세요" value={query} onChange={(event) => setQuery(event.target.value)} autoFocus />
              )}
              <div className={`siteArchiveList${panel === 'album' ? ' siteArchiveListMonths' : ''}`}>
                {results.map((banner) => {
                  const index = placeholderImages.indexOf(banner)
                  const number = String(index + 1).padStart(2, '0')
                  return (
                    <a href={`?album=${number}`} className="siteArchiveItem" key={banner.src}>
                      {panel !== 'album' && <img src={banner.src} alt="" loading="lazy" />}
                      <span className="siteArchiveCopy">
                        <strong>{panel === 'album' ? `${index + 1}월` : `${number} ${banner.caption?.title ?? ''}`}</strong>
                        <span>{panel === 'album' ? banner.caption?.title : banner.story?.memo ?? banner.caption?.description}</span>
                      </span>
                    </a>
                  )
                })}
              </div>
              {results.length === 0 && <p className="siteSearchEmpty">다른 단어로 추억을 찾아보세요.</p>}
            </>
          )}
        </div>
      </dialog>
    </>
  )
}
