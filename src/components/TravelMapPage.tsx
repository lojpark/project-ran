import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { travelMap, travelRegions, type TravelRegion } from '../assets/travelRegions'
import { TravelMapDrawing } from './TravelMapDrawing'
import { MagnetCollection } from './MagnetCollection'

const MIN_ZOOM = 1
const MAX_ZOOM = 32
const MAP_PADDING = 24

export function TravelMapPage() {
  const viewportRef = useRef<HTMLDivElement>(null)
  const pendingCenter = useRef<{ x: number; y: number } | null>({ x: 0.5, y: 0.5 })
  const drag = useRef<{ pointerId: number; x: number; y: number; left: number; top: number } | null>(null)
  const [size, setSize] = useState({ width: 0, height: 0 })
  const [zoom, setZoom] = useState(1)
  const [dragging, setDragging] = useState(false)
  const [focusedRegion, setFocusedRegion] = useState<string | null>(null)
  const [positionRequest, setPositionRequest] = useState(0)
  const ratio = travelMap.width / travelMap.height
  const baseWidth = Math.max(1, Math.min(size.width - MAP_PADDING * 2, (size.height - MAP_PADDING * 2) * ratio))
  const mapWidth = baseWidth * zoom
  const mapHeight = mapWidth / ratio
  // Leave enough space to center regions along the coast when zoomed in.
  const surfaceWidth = Math.max(size.width, mapWidth + (zoom > MIN_ZOOM ? size.width : MAP_PADDING * 2))
  const surfaceHeight = Math.max(size.height, mapHeight + (zoom > MIN_ZOOM ? size.height : MAP_PADDING * 2))

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    const observer = new ResizeObserver(() => {
      setSize({ width: viewport.clientWidth, height: viewport.clientHeight })
    })
    observer.observe(viewport)
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    const center = pendingCenter.current
    if (!viewport || !center || !size.width) return
    viewport.scrollTo({
      left: (surfaceWidth - mapWidth) / 2 + center.x * mapWidth - size.width / 2,
      top: (surfaceHeight - mapHeight) / 2 + center.y * mapHeight - size.height / 2,
      behavior: 'instant',
    })
    pendingCenter.current = null
  }, [size, mapWidth, mapHeight, surfaceWidth, surfaceHeight, positionRequest])

  const changeZoom = (next: number) => {
    const viewport = viewportRef.current
    if (!viewport) return
    pendingCenter.current = {
      x: (viewport.scrollLeft + size.width / 2 - (surfaceWidth - mapWidth) / 2) / mapWidth,
      y: (viewport.scrollTop + size.height / 2 - (surfaceHeight - mapHeight) / 2) / mapHeight,
    }
    setFocusedRegion(null)
    setZoom(Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, next)))
    setPositionRequest(current => current + 1)
  }

  const resetMap = () => {
    pendingCenter.current = { x: 0.5, y: 0.5 }
    setFocusedRegion(null)
    setZoom(MIN_ZOOM)
    setPositionRequest(current => current + 1)
    viewportRef.current?.scrollTo({ left: 0, top: 0, behavior: 'instant' })
  }

  const focusRegion = (region: TravelRegion) => {
    pendingCenter.current = {
      x: (region.bounds.x + region.bounds.width / 2) / travelMap.width,
      y: (region.bounds.y + region.bounds.height / 2) / travelMap.height,
    }
    setZoom(Math.min(MAX_ZOOM, Math.max(2, Math.min(
      size.width * 0.6 / (baseWidth * region.bounds.width / travelMap.width),
      size.height * 0.6 / (baseWidth * region.bounds.height / travelMap.width),
    ))))
    setFocusedRegion(region.id)
    setPositionRequest(current => current + 1)
    viewportRef.current?.focus({ preventScroll: true })
    viewportRef.current?.scrollIntoView({ block: 'center', behavior: 'instant' })
  }

  return (
    <main className="travelMapPage">
      <nav className="albumTopbar" aria-label="여행 지도 탐색">
        <a className="albumBack" href="./#travel-map">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m14 6-6 6 6 6" /></svg>
          메인으로 돌아가기
        </a>
        <span className="wishCount">{travelRegions.length}곳의 추억</span>
      </nav>

      <header className="travelMapPageHeader">
        <h1>우리의 여행 지도</h1>
        <p>함께 다녀온 곳마다, 하나씩 모아가는 추억.</p>
      </header>

      <section className="travelMapExplorer" aria-label="확대해서 보는 여행 지도">
        <div className="travelMapToolbar" role="group" aria-label="지도 크기 조절">
          <div className="travelMapZoomControls">
            <button type="button" aria-label="지도 축소" disabled={zoom <= MIN_ZOOM} onClick={() => changeZoom(zoom / 1.5)}>−</button>
            <output aria-label="지도 확대 비율" aria-live="polite">{Math.round(zoom * 100)}%</output>
            <button type="button" aria-label="지도 확대" disabled={zoom >= MAX_ZOOM} onClick={() => changeZoom(zoom * 1.5)}>+</button>
          </div>
          <button className="travelMapReset" type="button" onClick={resetMap}>전체 보기</button>
        </div>

        <p className="travelMapHint" id="travel-map-help">확대·축소 버튼으로 크기를 조절하고, 지도를 드래그해서 이동해보세요. 아래 지역을 누르면 해당 마그넷으로 이동해요.</p>
        <div
          className={`travelMapViewport${dragging ? ' travelMapDragging' : ''}`}
          ref={viewportRef}
          tabIndex={0}
          role="region"
          aria-label="확대 및 이동 가능한 대한민국 여행 지도"
          aria-describedby="travel-map-help"
          onKeyDown={(event) => {
            if (event.key === '+' || event.key === '=') { event.preventDefault(); changeZoom(zoom * 1.5) }
            if (event.key === '-') { event.preventDefault(); changeZoom(zoom / 1.5) }
            if (event.key === '0') { event.preventDefault(); resetMap() }
          }}
          onPointerDown={(event) => {
            if (event.pointerType === 'touch' || event.button !== 0 || zoom <= MIN_ZOOM) return
            event.preventDefault()
            event.currentTarget.focus({ preventScroll: true })
            event.currentTarget.setPointerCapture(event.pointerId)
            drag.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, left: event.currentTarget.scrollLeft, top: event.currentTarget.scrollTop }
            setDragging(true)
            setFocusedRegion(null)
          }}
          onPointerMove={(event) => {
            const start = drag.current
            if (!start || start.pointerId !== event.pointerId) return
            event.currentTarget.scrollLeft = start.left + start.x - event.clientX
            event.currentTarget.scrollTop = start.top + start.y - event.clientY
          }}
          onPointerUp={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
          }}
          onLostPointerCapture={() => { drag.current = null; setDragging(false) }}
          onPointerCancel={() => { drag.current = null; setDragging(false) }}
        >
          <div className="travelMapSurface" style={{ width: surfaceWidth, height: surfaceHeight }}>
            <div className="travelMapScaled" style={{ width: mapWidth, height: mapHeight }}><TravelMapDrawing /></div>
          </div>
        </div>
      </section>

      <MagnetCollection className="travelMapDestinations">
        <ul className="travelMagnetList">
          {travelRegions.map(region => (
            <li key={region.id}>
              <button className="travelMagnet" type="button" aria-label={`${region.name} 위치로 지도 확대`} aria-pressed={focusedRegion === region.id} onClick={() => focusRegion(region)}>
                <img src={region.src} alt="" width="72" height="72" />
                <span className="travelMagnetCopy"><span>{region.province}</span><strong>{region.name}</strong></span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="10" cy="10" r="6" /><path d="m15 15 5 5M10 7v6M7 10h6" /></svg>
              </button>
            </li>
          ))}
        </ul>
      </MagnetCollection>

      <footer className="albumFooter"><span>HYERAN&amp;BBOMI · 우리의 여행 기록</span><a className="albumBack" href="./#travel-map">메인으로 돌아가기</a></footer>
    </main>
  )
}
