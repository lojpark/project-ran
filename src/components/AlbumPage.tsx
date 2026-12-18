import { placeholderImages } from '../assets/placeholderImages'
import { sortStoryPhotos } from '../utils/storyPhotos'
import { AlbumPhoto } from './AlbumPhoto'
import { AlbumMonthNav } from './AlbumMonthNav'

type AlbumPageProps = {
  monthIndex: number | null
}

export function AlbumPage({ monthIndex }: AlbumPageProps) {
  if (monthIndex === null) {
    return (
      <main className="albumPage albumNotFound">
        <h1>앨범을 찾을 수 없어요</h1>
        <a className="albumBack" href="?month=01#monthly-story">메인으로 돌아가기</a>
      </main>
    )
  }

  const banner = placeholderImages[monthIndex]
  const number = String(monthIndex + 1).padStart(2, '0')
  const month = banner.caption?.title ?? `${monthIndex + 1}월`
  const subPhotos = sortStoryPhotos(banner.story?.photos ?? [])
    .filter(photo => photo.src !== banner.src)
  const photoCount = subPhotos.length + 1
  const videoCount = subPhotos.filter(photo => photo.type === 'video').length

  return (
    <main className="albumPage">
      <nav className="albumTopbar" aria-label="앨범 탐색">
        <a className="albumBack" href={`?month=${number}#monthly-story`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="m14 6-6 6 6 6" />
          </svg>
          메인으로 돌아가기
        </a>
        <span className="albumCount">{videoCount > 0 ? `사진 ${photoCount - videoCount}장 · 영상 ${videoCount}개` : `${photoCount}장의 기록`}</span>
      </nav>

      <header className="albumHeader">
        <p className="albumEyebrow">우리의 월별 앨범</p>
        <h1><span>{number}</span> {month}</h1>
        {banner.caption?.subtitle && <p className="albumSubtitle">{banner.caption.subtitle}</p>}
        <p className="albumMemo">{banner.story?.memo ?? banner.caption?.description ?? banner.alt}</p>
      </header>

      <AlbumMonthNav monthIndex={monthIndex} />

      <section className="albumCollection" aria-label={`${monthIndex + 1}월 사진과 영상 앨범`}>
        <AlbumPhoto
          photo={{ src: banner.src, alt: banner.alt }}
          index={0}
          subPhotoCount={subPhotos.length}
          featured
        />
        {subPhotos.length > 0 && (
          <div className="albumGrid">
            {subPhotos.map((photo, index) => (
              <AlbumPhoto photo={photo} index={index + 1} subPhotoCount={subPhotos.length} key={`${photo.src}-${index}`} />
            ))}
          </div>
        )}
      </section>

      <AlbumMonthNav monthIndex={monthIndex} className="albumMonthNavBottom" />

      <footer className="albumFooter">
        <span>{number} {month} · 우리의 소중한 장면들</span>
        <a className="albumBack" href={`?month=${number}#monthly-story`}>그달의 한 줄로 돌아가기</a>
      </footer>
    </main>
  )
}
