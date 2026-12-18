import { placeholderImages } from '../assets/placeholderImages'

type AlbumMonthNavProps = {
  monthIndex: number
  className?: string
}

export function AlbumMonthNav({ monthIndex, className = '' }: AlbumMonthNavProps) {
  return (
    <nav className={`albumMonthNav ${className}`} aria-label="다른 달 앨범으로 이동">
      {placeholderImages.map((banner, index) => (
        <a
          key={banner.src}
          href={`?album=${String(index + 1).padStart(2, '0')}`}
          aria-label={`${index + 1}월 앨범`}
          aria-current={index === monthIndex ? 'page' : undefined}
        >
          {index + 1}월
        </a>
      ))}
    </nav>
  )
}
