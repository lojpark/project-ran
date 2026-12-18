import type { CSSProperties } from 'react'
import type { BannerImage, StoryPhoto } from '../assets/placeholderImages'
import { sortStoryPhotos } from '../utils/storyPhotos'

type MonthlyStoryProps = {
  banner: BannerImage
  index: number
  onPrevious: () => void
  onNext: () => void
}

export function MonthlyStory({ banner, index, onPrevious, onNext }: MonthlyStoryProps) {
  const number = String(index + 1).padStart(2, '0')
  const month = banner.caption?.title ?? `${index + 1}월`
  const memo = banner.story?.memo ?? banner.caption?.description ?? banner.alt
  const photos: StoryPhoto[] = sortStoryPhotos(banner.story?.photos ?? [
    { src: banner.src, alt: `${index + 1}월의 추억, 첫 번째 장면`, objectPosition: '25% 25%' },
    { src: banner.src, alt: `${index + 1}월의 추억, 두 번째 장면`, objectPosition: '50% 50%' },
    { src: banner.src, alt: `${index + 1}월의 추억, 세 번째 장면`, objectPosition: '75% 75%' },
  ]).slice(0, 10)
  return (
    <section id="monthly-story" className={`monthlyStory${photos.length > 6 ? ' monthlyStoryManyPhotos' : ''}`} aria-label="그달의 한 줄" data-photo-count={photos.length}>
      <div className="monthlyStoryContent" key={number} data-month={number}>
        {photos.length > 0 && (
          <div className="monthlyStoryPhotos" role="group" aria-label={`${index + 1}월의 추억 사진과 영상`} style={{ '--story-photo-count': photos.length, '--story-mobile-photo-count': Math.min(photos.length, 3) } as CSSProperties}>
            {photos.map((photo, photoIndex) => (
              <figure className="monthlyStoryPhoto" key={`${photo.src}-${photoIndex}`}>
                <a
                  className="monthlyStoryPhotoLink"
                  href={`?album=${number}`}
                  aria-label={`${index + 1}월 앨범 보기, ${photoIndex + 1}번째 ${photo.type === 'video' ? '영상' : '사진'}`}
                >
                  <span className="monthlyStoryPhotoWindow">
                    <img
                      src={photo.type === 'video' ? photo.poster : photo.src}
                      alt={photo.alt}
                      style={{ objectPosition: photo.objectPosition ?? 'center' }}
                      decoding="async"
                    />
                  </span>
                  {photo.type === 'video' && (
                    <span className="monthlyStoryVideoBadge" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="currentColor"><path d="m9 5 11 7-11 7z" /></svg>
                      영상
                    </span>
                  )}
                  <span className="monthlyStoryPhotoIndex" aria-hidden="true">{String(photoIndex + 1).padStart(2, '0')}</span>
                </a>
              </figure>
            ))}
          </div>
        )}

        <div className="monthlyStoryCopy">
          <h2 className="monthlyStoryMonth">
            <span className="monthlyStoryNumber">{number}</span>
            <span>{month}</span>
          </h2>
          <p className="monthlyStoryMemo">{memo}</p>
          <a className="monthlyStoryAlbumLink" href={`?album=${number}`}>
            앨범 보기
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" /></svg>
          </a>
        </div>
      </div>

      <nav className="monthlyStoryNav" aria-label="달별 추억 탐색">
        <button type="button" onClick={onPrevious} aria-label="이전 달" aria-controls="main-carousel">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="m14 6-6 6 6 6" />
          </svg>
        </button>
        <button type="button" onClick={onNext} aria-label="다음 달" aria-controls="main-carousel">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="m10 6 6 6-6 6" />
          </svg>
        </button>
      </nav>
      <span className="storyAnnouncement" role="status" aria-atomic="true">
        {number} {month}, {memo}
      </span>
    </section>
  )
}
