import { useRef } from 'react'
import { DotArrowSVG } from './TracksAndPrizes.jsx'
import { useBriefReveals } from './trackMotion.js'
import { mainResultTracks, getResultsLinkForTrack, getTrackShortlistCount } from './resultsData.js'
import './track-detail.css'
import './track-problems.css'
import './results-page.css'

export default function ResultsPage({ onNavigate }) {
  const listRef = useRef(null)
  useBriefReveals(listRef)

  const follow = (page) => (event) => {
    if (!onNavigate || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    onNavigate(page)
  }

  return (
    <div className="track-detail ps-index results-page">
      <div className="ps-container">
        <div className="ps-breadcrumb results-breadcrumb">
          <a className="td-back" href="/" onClick={follow('home')}>
            <span aria-hidden="true">←</span> Back to Home
          </a>
          <span className="ps-breadcrumb-separator" aria-hidden="true">/</span>
          <a className="ps-parent-link" href="/tracks" onClick={follow('tracks')}>
            Explore tracks
          </a>
        </div>

        <header className="ps-header results-hub-header">
          <div className="ps-heading-copy">
            <h1>Track Results</h1>
          </div>
        </header>

        <section aria-labelledby="results-tracks-heading" className="ps-selection">
          <h2 id="results-tracks-heading" className="sr-only">Results by track</h2>

          <ol ref={listRef} className="results-index-list">
            {mainResultTracks.map((track) => {
              const { page, path } = getResultsLinkForTrack(track)
              const count = getTrackShortlistCount(track)
              return (
                <li key={track.slug}>
                  <a
                    className="results-index-row"
                    href={path}
                    onClick={follow(page)}
                    aria-labelledby={`results-title-${track.slug}`}
                  >
                    <span className="results-index-numeral" aria-hidden="true">
                      {track.numeral}
                    </span>
                    <h3 className="results-index-title" id={`results-title-${track.slug}`}>
                      {track.title}
                    </h3>
                    <span className="results-index-right">
                      {count > 0 && (
                        <span className="results-index-count">
                          {String(count).padStart(2, '0')} Shortlisted
                        </span>
                      )}
                      <span className="results-index-arrow" aria-hidden="true">
                        <DotArrowSVG />
                      </span>
                    </span>
                  </a>
                </li>
              )
            })}
          </ol>
        </section>
      </div>
    </div>
  )
}
