import { useEffect, useRef, useState } from 'react'
import { DotArrowSVG } from './TracksAndPrizes.jsx'
import { useBriefReveals } from './trackMotion.js'
import {
  getResultsLinkForTrack,
  getTrackResults,
} from './resultsData.js'
import './track-detail.css'
import './track-problems.css'
import './results-page.css'

const EMPTY_LIST = []

export default function TrackResultsPage({ track, onNavigate }) {
  const cardsRef = useRef(null)
  useBriefReveals(cardsRef)

  const trackResults = getTrackResults(track)
  const selectedRound = trackResults?.activeRound || 'round-1'
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPs, setSelectedPs] = useState('all')
  const [filterOpen, setFilterOpen] = useState(false)
  const filterRef = useRef(null)

  useEffect(() => {
    if (!filterOpen) return undefined
    const closeOutside = (event) => {
      if (!filterRef.current?.contains(event.target)) setFilterOpen(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [filterOpen])

  const follow = (page) => (event) => {
    if (!onNavigate || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    onNavigate(page)
  }

  const startupTracks = track.subtracks || []
  const isStartupRoot = startupTracks.length > 0
  const startupParent = track.startupParent
  const parentResultsLink = startupParent ? getResultsLinkForTrack(startupParent) : null

  const activeRoundData = trackResults?.rounds?.[selectedRound]
  const teams = activeRoundData?.teams || EMPTY_LIST
  const winners = activeRoundData?.winners || EMPTY_LIST

  const problemOptions = Array.from(new Set(teams.map((t) => t.ps).filter(Boolean)))

  const query = searchQuery.trim().toLowerCase()
  const filteredTeams = teams
    .filter((team) => {
      if (selectedPs !== 'all' && team.ps !== selectedPs) return false
      if (!query) return true
      return (
        team.name.toLowerCase().includes(query) ||
        (team.leader && team.leader.toLowerCase().includes(query)) ||
        (team.id && team.id.toLowerCase().includes(query)) ||
        (team.ps && team.ps.toLowerCase().includes(query))
      )
    })
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }))

  const hasTeamIds = filteredTeams.some((team) => Boolean(team.id))
  const hasLeaderColumn = teams.some((team) => Boolean(team.leader))
  const hasPsColumn = filteredTeams.some((team) => Boolean(team.ps))

  return (
    <div className="track-detail ps-index results-page">
      <div className="ps-container">
        <div className="ps-breadcrumb results-breadcrumb">
          <a className="td-back" href="/results" onClick={follow('results')}>
            <span aria-hidden="true">←</span> All results
          </a>
          {startupParent && parentResultsLink && (
            <>
              <span className="ps-breadcrumb-separator" aria-hidden="true">/</span>
              <a
                className="ps-parent-link"
                href={parentResultsLink.path}
                onClick={follow(parentResultsLink.page)}
              >
                {startupParent.title}
              </a>
            </>
          )}
        </div>

        <header className="ps-header">
          <div className="ps-heading-copy">
            <p className="ps-category">
              {startupParent ? startupParent.title : `Track ${track.numeral}`} / Results
            </p>
            <h1>{track.title}</h1>
          </div>
        </header>

        {trackResults?.comingSoon ? (
          <section aria-labelledby="results-coming-soon" className="ps-selection">
            <h2 id="results-coming-soon" className="sr-only">Coming soon</h2>
            <div className="ps-empty results-empty">
              <strong>Coming soon</strong>
              <p>
                {trackResults.comingSoonMessage || `Results for ${track.title} will be published here soon.`}
              </p>
            </div>
          </section>
        ) : isStartupRoot ? (
          <section aria-labelledby="results-startup-heading" className="ps-selection">
            <h2 id="results-startup-heading" className="sr-only">Startup track results</h2>
            <div className="ps-section-bar">
              <p className="ps-count">
                <strong>{String(startupTracks.length).padStart(2, '0')}</strong> Startup tracks
              </p>
            </div>
            <ol ref={cardsRef} className="results-index-list">
              {startupTracks.map((subtrack, index) => {
                const link = getResultsLinkForTrack(subtrack)
                const numeral = String(index + 1).padStart(2, '0')
                return (
                  <li key={subtrack.slug}>
                    <a
                      className="results-index-row"
                      href={link.path}
                      onClick={follow(link.page)}
                      aria-labelledby={`results-startup-title-${subtrack.slug}`}
                    >
                      <span className="results-index-numeral" aria-hidden="true">
                        {numeral}
                      </span>
                      <h3 className="results-index-title" id={`results-startup-title-${subtrack.slug}`}>
                        {subtrack.title}
                      </h3>
                      <span className="results-index-right">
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
        ) : (
          <section aria-labelledby="results-list-heading" className="ps-selection">
            <h2 id="results-list-heading" className="sr-only">
              {activeRoundData?.label || 'Track results'}
            </h2>

            {selectedRound !== 'finale' && teams.length > 0 && (
              <aside className="results-notice" role="note" aria-label="Results notice">
                <p>Team leaders will receive an email regarding the details of the next round and the WhatsApp link.</p>
                <p>Keep an eye on your inbox.</p>
                {track.slug === 'track-5' && (
                  <p>Results for the BMSIT exclusive problem statement will be announced soon. We need more time to review the large number of registrations.</p>
                )}
              </aside>
            )}

            {selectedRound !== 'finale' && teams.length > 0 && (
              <div className="results-filters">
                <label className="results-search-field">
                  <span className="sr-only">Search teams</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-3.5-3.5" />
                  </svg>
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search by team or leader name..."
                  />
                </label>
                {problemOptions.length > 1 && (
                  <div className="results-ps-filter" ref={filterRef} onKeyDown={(event) => {
                    if (event.key === 'Escape') {
                      setFilterOpen(false)
                      filterRef.current?.querySelector('.results-ps-trigger')?.focus()
                    }
                  }}>
                    <button
                      type="button"
                      className="results-ps-trigger"
                      aria-label={`Filter by problem statement: ${selectedPs === 'all' ? 'All problem statements' : selectedPs}`}
                      aria-expanded={filterOpen}
                      aria-controls="results-ps-options"
                      onClick={() => setFilterOpen((open) => !open)}
                    >
                      <span>{selectedPs === 'all' ? 'All problem statements' : selectedPs}</span>
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
                    </button>
                    {filterOpen && (
                      <div className="results-ps-options" id="results-ps-options" role="group" aria-label="Problem statements">
                        {[['all', 'All problem statements'], ...problemOptions.map((ps) => [ps, ps])].map(([value, label]) => (
                          <button key={value} type="button" className="results-ps-option" aria-pressed={selectedPs === value} onClick={() => {
                            setSelectedPs(value)
                            setFilterOpen(false)
                            filterRef.current?.querySelector('.results-ps-trigger')?.focus()
                          }}>{label}</button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {selectedRound === 'finale' ? (
              winners.length > 0 ? (
                <ol className="results-podium-grid">
                  {winners.map((winner, index) => (
                    <li key={winner.id} className={`results-podium-card${index === 0 ? ' results-podium-card--first' : ''}`}>
                      <div className="results-podium-top">
                        <span className="results-podium-place">{winner.place}</span>
                        {winner.prize && <span className="results-podium-prize">{winner.prize}</span>}
                      </div>
                      <h3>{winner.name}</h3>
                      <p className="results-podium-id">{winner.id}</p>
                      <p className="results-podium-college">{winner.college}</p>
                      {winner.ps && <p className="results-podium-ps">{winner.ps}</p>}
                    </li>
                  ))}
                </ol>
              ) : (
                <div className="ps-empty results-empty">
                  <strong>Grand Finale results awaited</strong>
                  <p>
                    Winners for {track.title} will be announced on {activeRoundData?.publishedOn || '29 December 2026'} following the 24-hour on-campus sprint at BMSIT&amp;M.
                  </p>
                </div>
              )
            ) : teams.length === 0 ? (
              <div className="ps-empty results-empty">
                <strong>Results scheduled for {activeRoundData?.publishedOn || 'TBA'}</strong>
                <p>
                  {activeRoundData?.label} results for {track.title} will be published here once evaluations conclude.
                </p>
              </div>
            ) : filteredTeams.length === 0 ? (
              <div className="ps-empty results-empty">
                <strong>No matching teams</strong>
                <p>Try clearing your search or selecting a different problem statement filter.</p>
              </div>
            ) : (
              <div className="results-table-wrap">
                <table className={`results-table results-table--${2 + Number(hasTeamIds) + Number(hasLeaderColumn) + Number(hasPsColumn)}-columns`}>
                  <thead>
                    <tr>
                      <th scope="col">#</th>
                      {hasTeamIds && <th scope="col">Team ID</th>}
                      <th scope="col">Team Name</th>
                      {hasLeaderColumn && <th scope="col" className="results-th-leader">Team Leader</th>}
                      {hasPsColumn && (
                        <th scope="col" className="results-th-ps">
                          <span className="results-ps-full">Problem Statement</span>
                          <span className="results-ps-short">PS</span>
                        </th>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTeams.map((team, index) => {
                      const shortPs = team.ps?.match(/^PS\s*\d+/i)?.[0] || team.ps
                      return (
                        <tr key={team.id || `${team.name}-${team.ps || index}`}>
                          <td data-label="#">{String(index + 1).padStart(2, '0')}</td>
                          {hasTeamIds && <td data-label="Team ID" className="results-cell-mono">{team.id}</td>}
                          <td data-label="Team Name" className="results-cell-name">{team.name}</td>
                          {hasLeaderColumn && <td data-label="Team Leader" className="results-cell-leader">{team.leader || '—'}</td>}
                          {hasPsColumn && (
                            <td data-label="Problem Statement" className="results-cell-ps">
                              <span className="results-ps-full">{team.ps}</span>
                              <span className="results-ps-short">{shortPs}</span>
                            </td>
                          )}
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  )
}
