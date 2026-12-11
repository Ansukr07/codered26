import { useRef } from 'react'
import { DotArrowSVG } from './TracksAndPrizes.jsx'
import { useBriefReveals } from './trackMotion.js'
import './results-page.css'

export default function TrackIndexList({ entries, heading, headingId, onNavigate }) {
  const listRef = useRef(null)
  useBriefReveals(listRef)

  const follow = (page) => (event) => {
    if (!onNavigate || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    onNavigate(page)
  }

  return <section aria-labelledby={headingId} className="ps-selection">
    <h2 id={headingId} className="sr-only">{heading}</h2>
    <ol ref={listRef} className="results-index-list">
      {entries.map(({ path, page, numeral, title, titleId }) => (
        <li key={path}>
          <a className="results-index-row" href={path} onClick={follow(page)} aria-labelledby={titleId}>
            <span className="results-index-numeral" aria-hidden="true">{numeral}</span>
            <h3 className="results-index-title" id={titleId}>{title}</h3>
            <span className="results-index-right">
              <span className="results-index-arrow" aria-hidden="true"><DotArrowSVG /></span>
            </span>
          </a>
        </li>
      ))}
    </ol>
  </section>
}
