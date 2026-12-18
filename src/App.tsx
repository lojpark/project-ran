import { useEffect } from 'react'
import { ImageCarousel } from './components/ImageCarousel'
import { AlbumPage } from './components/AlbumPage'
import { placeholderImages } from './assets/placeholderImages'
import { SiteHeader } from './components/SiteHeader'
import { Milestones } from './components/Milestones'
import { SharedMemories } from './components/SharedMemories'
import { BabyAlbum } from './components/BabyAlbum'
import { SiteFooter } from './components/SiteFooter'
import { TravelMapPage } from './components/TravelMapPage'

function monthIndex(value: string | null) {
  if (!value || !/^\d{1,2}$/.test(value)) return null
  const number = Number(value)
  return number >= 1 && number <= 12 ? number - 1 : null
}

function App() {
  const params = new URLSearchParams(window.location.search)
  const isAlbum = params.has('album')
  const isMap = !isAlbum && params.get('map') === '1'
  const albumMonth = monthIndex(params.get('album'))

  useEffect(() => {
    document.title = isMap ? '우리의 여행 지도 · HYERAN&BBOMI' : isAlbum
      ? albumMonth === null
        ? '앨범을 찾을 수 없어요'
        : `${String(albumMonth + 1).padStart(2, '0')} ${placeholderImages[albumMonth].caption?.title ?? ''} · 우리의 월별 앨범`
      : '우리의 월별 기록'
  }, [isAlbum, isMap, albumMonth])

  const content = isMap ? <TravelMapPage /> : isAlbum ? <AlbumPage monthIndex={albumMonth} /> : (
    <div className="page">
      <main>
        <ImageCarousel initialIndex={monthIndex(params.get('month')) ?? 0} />
        <Milestones />
        <SharedMemories />
        <BabyAlbum />
      </main>
      <SiteFooter />
    </div>
  )

  return (
    <div id="home">
      <SiteHeader activePage={isAlbum ? 'album' : isMap ? undefined : 'home'} />
      {content}
    </div>
  )
}

export default App
