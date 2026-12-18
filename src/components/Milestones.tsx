import { milestones } from '../assets/milestones'
import type { MilestoneIcon } from '../assets/milestones'

function MilestoneSymbol({ icon }: { icon: MilestoneIcon }) {
  const shapes = {
    heart: <path d="M18 30 6 18C-1 11 9 2 15 8l3 3 3-3c6-6 16 3 9 10Z" />,
    rings: (
      <>
        <ellipse cx="12" cy="21" rx="7" ry="8" transform="rotate(-14 12 21)" />
        <ellipse cx="22" cy="21" rx="7" ry="8" transform="rotate(14 22 21)" />
        <path d="m8 8 3-4 4 1 2 4-5 5Z M11 4l1 10 M8 8l9 1" />
      </>
    ),
    home: (
      <>
        <path d="M5 16 17 5l12 11v15H5Z M13 31V20h8v11" />
        <path d="M10 10V5h5" />
      </>
    ),
    stroller: (
      <>
        <path d="M3 7h5l4 17h14l5-12H9 M16 12V3c8 0 14 4 14 9Z" />
        <circle cx="14" cy="29" r="2.5" />
        <circle cx="26" cy="29" r="2.5" />
      </>
    ),
  }

  return (
    <svg className="milestoneIcon" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {shapes[icon]}
    </svg>
  )
}

export function Milestones() {
  return (
    <section className="milestones" id="milestones" aria-labelledby="milestones-title">
      <div className="milestonesInner">
        <header className="milestonesHeading">
          <h2 id="milestones-title">Milestones</h2>
          <p>우리의 소중한 발걸음</p>
        </header>
        <ol className="milestoneTimeline">
          {milestones.map((milestone) => (
            <li className="milestoneItem" key={`${milestone.date}-${milestone.icon}`}>
              <article className="milestoneCard">
                <time dateTime={milestone.date}>{milestone.date.replaceAll('-', '.')}</time>
                <MilestoneSymbol icon={milestone.icon} />
                <h3>{milestone.title}</h3>
                <p>{milestone.description}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
