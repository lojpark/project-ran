import type { ReactNode } from 'react'
import { travelRegions } from '../assets/travelRegions'

export function MagnetCollection({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <details className={`travelCollectionAccordion ${className}`}>
      <summary>
        <h2 className="travelCollectionTitle">
          <span>우리의 마그넷 컬렉션</span>
          <span className="travelCollectionCount">{travelRegions.length}곳</span>
          <svg className="travelCollectionChevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
        </h2>
      </summary>
      <div className="travelCollectionBody">{children}</div>
    </details>
  )
}
