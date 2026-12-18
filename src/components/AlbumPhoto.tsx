import { useState } from 'react'
import type { CSSProperties } from 'react'
import type { StoryPhoto } from '../assets/placeholderImages'

type AlbumPhotoProps = {
  photo: StoryPhoto
  index: number
  subPhotoCount: number
  featured?: boolean
}

export function AlbumPhoto({ photo, index, subPhotoCount, featured = false }: AlbumPhotoProps) {
  const [ratio, setRatio] = useState(4 / 3)
  const isVideo = photo.type === 'video'
  const mediaLabel = isVideo ? '영상' : '사진'

  return (
    <figure
      className={`albumPhoto${featured ? ' albumPhotoFeatured' : ''}`}
      style={{ '--photoRatio': ratio } as CSSProperties}
    >
      <div className="albumPhotoImage">
        {isVideo ? (
          <video
            src={photo.playbackSrc ?? photo.src}
            poster={photo.poster}
            controls
            playsInline
            preload="metadata"
            aria-label={photo.alt}
            onLoadedMetadata={(event) => {
              const video = event.currentTarget
              if (video.videoWidth && video.videoHeight) {
                setRatio(video.videoWidth / video.videoHeight)
              }
            }}
          />
        ) : <img
          src={photo.src}
          alt={photo.alt}
          loading={featured ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={(event) => {
            const image = event.currentTarget
            if (image.naturalWidth && image.naturalHeight) {
              setRatio(image.naturalWidth / image.naturalHeight)
            }
          }}
        />}
      </div>
      <figcaption>
        <span>
          {featured ? '대표 사진' : (
            <>{mediaLabel} {String(index).padStart(2, '0')} <span className="albumPhotoTotal">/ {String(subPhotoCount).padStart(2, '0')}</span></>
          )}
        </span>
        <a href={photo.src} target="_blank" rel="noreferrer" aria-label={`${featured ? '대표 사진' : `${index}번째 ${mediaLabel}`} 원본 보기, 새 탭`}>원본 보기 ↗</a>
      </figcaption>
    </figure>
  )
}
