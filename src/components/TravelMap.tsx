import { useRef, useState } from 'react'
import { travelRegions, type TravelRegion } from '../assets/travelRegions'
import { TravelMapDrawing } from './TravelMapDrawing'
import { MagnetCollection } from './MagnetCollection'

export function TravelMap() {
  const [selected, setSelected] = useState<TravelRegion | null>(null)
  const viewerRef = useRef<HTMLDialogElement>(null)

  const openMagnet = (region: TravelRegion) => {
    setSelected(region)
    viewerRef.current?.showModal()
  }

  return (
    <section className="memoryPanel travelPanel" id="travel-map" aria-labelledby="travel-map-title">
      <header className="memoryPanelHeader">
        <div>
          <h2 id="travel-map-title">우리의 여행 지도</h2>
          <p>함께 다녀온 곳마다, 하나씩 모아가는 추억.</p>
        </div>
        <span className="wishCount">{travelRegions.length}곳</span>
      </header>

      <div className="travelMapCard">
        <a className="travelMapCanvas travelMapLink" href="?map=1" aria-label="우리의 여행 지도 크게 보기">
          <TravelMapDrawing />
          <span className="travelMapOpen">지도 크게 보기 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" /></svg></span>
        </a>

        <MagnetCollection className="travelCollection">
          <ul className="travelMagnetList">
            {travelRegions.map(region => (
              <li key={region.id}>
                <button className="travelMagnet" type="button" onClick={() => openMagnet(region)} aria-label={`${region.name} 마그넷 크게 보기`} aria-haspopup="dialog">
                  <img src={region.src} alt="" width="72" height="72" />
                  <span className="travelMagnetCopy"><span>{region.province}</span><strong>{region.name}</strong></span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
                </button>
              </li>
            ))}
          </ul>
        </MagnetCollection>
      </div>

      <dialog className="travelMagnetViewer" ref={viewerRef} aria-labelledby="travel-magnet-title" onClose={() => setSelected(null)} onClick={(event) => {
        if (event.target === event.currentTarget) viewerRef.current?.close()
      }}>
        <header>
          <div><p>{selected?.province}</p><h2 id="travel-magnet-title">{selected?.name} 마그넷</h2></div>
          <button type="button" onClick={() => viewerRef.current?.close()} aria-label="마그넷 닫기">×</button>
        </header>
        {selected && <img className="travelMagnetOriginal" src={selected.src} alt={`${selected.name} 지역 모양의 여행 마그넷`} />}
      </dialog>
    </section>
  )
}
