import TrackIndexList from './TrackIndexList.jsx'
import { mainResultTracks, getResultsLinkForTrack } from './resultsData.js'
import './track-detail.css'
import './track-problems.css'

export default function ResultsPage({ onNavigate }) {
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

        <TrackIndexList entries={mainResultTracks.map((track) => ({
          ...getResultsLinkForTrack(track), numeral: track.numeral, title: track.title, titleId: `results-title-${track.slug}`,
        }))} heading="Results by track" headingId="results-tracks-heading" onNavigate={onNavigate} />
      </div>
    </div>
  )
}
