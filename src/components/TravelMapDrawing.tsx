import { travelMap, travelRegions } from '../assets/travelRegions'

export function TravelMapDrawing() {
  return (
    <svg className="travelMapDrawing" width={travelMap.width} height={travelMap.height} viewBox={`0 0 ${travelMap.width} ${travelMap.height}`} role="img" aria-label={`우리가 다녀온 지역: ${travelRegions.map(region => region.name).join(', ')}. 대한민국 지도`}>
      <image href={travelMap.src} width={travelMap.width} height={travelMap.height} />
      {travelRegions.map(region => (
        <image key={region.id} href={region.src} x={region.bounds.x} y={region.bounds.y} width={region.bounds.width} height={region.bounds.height} />
      ))}
    </svg>
  )
}
