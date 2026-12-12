import { useEffect, useRef, useState } from 'react'
import TrackIndexList from './TrackIndexList.jsx'
import { getDuplicateTeamLeaders, round2PanelGroups, round2Tracks } from './round2Panels.js'
import './track-detail.css'
import './track-problems.css'
import './round2.css'

async function queueRequest({ staff = false, day, panelId, method = 'GET', body, signal } = {}) {
  const query = new URLSearchParams()
  if (staff) query.set('staff', '')
  if (day) query.set('day', day)
  if (panelId) query.set('panel', panelId)
  const response = await fetch(`/api/round2${query.size ? `?${query}` : ''}`, {
    method,
    body: body === undefined ? undefined : JSON.stringify(body),
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    cache: 'no-store',
    signal: signal ? AbortSignal.any([signal, AbortSignal.timeout(10000)]) : AbortSignal.timeout(10000),
  }).catch((error) => {
    if (error.name === 'TimeoutError') throw new Error('The queue server took too long to respond. Try again.')
    throw error
  })
  const result = await response.json().catch(() => null)
  if (!response.ok || !result) {
    throw Object.assign(new Error(result?.message || 'The queue service is unavailable. Try again shortly.'), { status: response.status })
  }
  return result
}

const panelNotes = { waiting: 'Awaiting first team', complete: 'Panel complete' }
const queueUpdateChannel = 'codered-round2-queue'

function notifyQueueUpdate(roundStarted) {
  if (typeof BroadcastChannel !== 'function') return
  const channel = new BroadcastChannel(queueUpdateChannel)
  channel.postMessage({ roundStarted })
  channel.close()
}

export function Round2Page({ track, onNavigate }) {
  const links = track ? track.subtracks : round2Tracks
  return <div className="track-detail ps-index round2-shell">
    <div className="ps-container">
      <Round2Header backHref={track?.parent?.path ?? (track ? '/round2' : '/')}
        backLabel={track?.parent?.title ?? (track ? 'All tracks' : 'Back to Home')}
        category={track && !links ? `Track ${track.groups?.[0]?.numeral ?? track.numeral} / Round 2` : undefined}
        title={track?.title ?? 'Round 2 Team Queue'} />
      {links ? <TrackIndexList entries={links.map((entry) => ({ ...entry, titleId: `round2-title-${entry.id}` }))}
        heading={track ? 'Startup tracks' : 'Round 2 tracks'} headingId="round2-tracks-heading" onNavigate={onNavigate} /> : <TrackQueue track={track} />}
    </div>
  </div>
}

function Round2Header({ backHref, backLabel, category, title }) {
  return <>
    <div className="ps-breadcrumb results-breadcrumb">
      <a className="td-back" href={backHref}><span aria-hidden="true">←</span>{backLabel}</a>
    </div>
    <header className={category ? 'ps-header' : 'ps-header results-hub-header'}>
      <div className="ps-heading-copy">
        {category && <p className="ps-category">{category}</p>}
        <h1>{title}</h1>
      </div>
    </header>
  </>
}

function TrackQueue({ track }) {
  const [feed, setFeed] = useState({ panels: {}, status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()
    const channel = typeof BroadcastChannel === 'function' ? new BroadcastChannel(queueUpdateChannel) : null
    let timer
    let refreshing = false
    let refreshPending = false
    let visibilityVersion = 0
    async function refresh() {
      if (controller.signal.aborted) return
      if (refreshing) {
        refreshPending = true
        return
      }
      clearTimeout(timer)
      refreshing = true
      const requestVersion = visibilityVersion
      try {
        const { panels, roundStarted, activeDay } = await queueRequest({ signal: controller.signal })
        if (!controller.signal.aborted && requestVersion === visibilityVersion) {
          setFeed({ panels: Object.fromEntries(panels.map((panel) => [panel.id, panel])), roundStarted, activeDay, status: 'ready' })
        }
      } catch {
        if (!controller.signal.aborted && requestVersion === visibilityVersion) {
          setFeed({ panels: {}, status: 'error' })
        }
      } finally {
        refreshing = false
        if (!controller.signal.aborted) {
          const delay = refreshPending ? 0 : 5000
          refreshPending = false
          timer = setTimeout(refresh, delay)
        }
      }
    }
    function refreshVisible() {
      if (document.visibilityState === 'visible') void refresh()
    }
    channel?.addEventListener('message', (event) => {
      if (typeof event.data?.roundStarted === 'boolean') {
        visibilityVersion += 1
        setFeed({ panels: {}, status: event.data.roundStarted ? 'loading' : 'ready' })
      }
      void refresh()
    })
    window.addEventListener('focus', refreshVisible)
    window.addEventListener('pageshow', refreshVisible)
    document.addEventListener('visibilitychange', refreshVisible)
    void refresh()
    return () => {
      controller.abort()
      clearTimeout(timer)
      channel?.close()
      window.removeEventListener('focus', refreshVisible)
      window.removeEventListener('pageshow', refreshVisible)
      document.removeEventListener('visibilitychange', refreshVisible)
    }
  }, [])

  const day = feed.activeDay ?? 1
  const panels = track.panels.filter((panel) => {
    const queue = feed.panels[panel.id]
    return queue && queue.status !== 'unscheduled'
  })
  const hasSchedule = panels.length > 0
  if (feed.status !== 'ready' || !feed.roundStarted || !hasSchedule) {
    const waiting = feed.status === 'ready' && !feed.roundStarted
    const title = feed.status === 'loading' ? 'Loading queue' : feed.status === 'error' ? 'Queue unavailable' : waiting ? 'Round 2 has not started yet' : `No teams scheduled for Day ${day}`
    const detail = feed.status === 'loading' ? 'Checking the latest presentation order…' : feed.status === 'error' ? 'The live queue could not be reached. This page will retry automatically.' : waiting ? 'The presentation order will appear here when the day begins.' : 'There is no presentation queue for this track today.'
    return <section className="ps-selection" aria-labelledby="round2-queue-heading" role="status">
      <h2 id="round2-queue-heading" className="sr-only">Presentation queue</h2>
      <div className="ps-empty results-empty"><strong>{title}</strong><p>{detail}</p></div>
    </section>
  }
  return <>
    <p className="round2-feed round2-feed--ready" role="status">Day {day} · Live updates</p>
    <div className="round2-grid">
      {panels.map((panel) => <PanelCard key={panel.id} panel={panel} queue={feed.panels[panel.id]} />)}
    </div>
  </>
}

function PanelCard({ panel, queue }) {
  const note = panelNotes[queue.status]
  const rows = [...(queue.current ? [queue.current] : []), ...queue.next]
  return <article className="round2-panel">
    <header className="round2-panel-heading">
      <h2>{panel.title}</h2>
    </header>
    <div className="round2-panel-content">
      {note && <p className="round2-panel-status" data-status={queue.status}>{note}</p>}
      {rows.length > 0 && <ul className="round2-team-list">
        {rows.map((team) => {
          const current = team === queue.current
          return <li key={team.number} className={current ? 'is-current' : undefined}>
            <span className="round2-team-position">{String(team.number).padStart(2, '0')}</span>
            <QueueTeamName name={team.name} leader={team.leader} />
            <span className="round2-label">{current ? 'Ongoing' : 'Next'}</span>
          </li>
        })}
      </ul>}
    </div>
  </article>
}

function QueueTeamName({ name, leader }) {
  return <span className="round2-team-name">
    {name}
    {leader && <small className="round2-team-leader">[{leader}]</small>}
  </span>
}

export function Round2StaffPage() {
  const [account, setAccount] = useState(undefined)
  const [selectedDay, setSelectedDay] = useState(null)
  const [selectedId, setSelectedId] = useState('')
  const [revision, setRevision] = useState(0)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [refreshError, setRefreshError] = useState('')
  const [publishedVersion, setPublishedVersion] = useState(null)
  const sessionCheck = useRef(null)
  const sessionActive = useRef(false)
  const writing = useRef(false)

  useEffect(() => {
    const channel = typeof BroadcastChannel === 'function' ? new BroadcastChannel(queueUpdateChannel) : null
    let controller
    let timer
    let disposed = false
    async function refresh() {
      if (disposed || writing.current) return
      clearTimeout(timer)
      controller?.abort()
      const request = new AbortController()
      controller = request
      sessionCheck.current = request
      try {
        const data = await queueRequest({ staff: true, day: selectedDay, panelId: selectedId, signal: request.signal })
        if (request.signal.aborted) return
        sessionActive.current = true
        setAccount(data)
        setRefreshError('')
      } catch (error) {
        if (request.signal.aborted) return
        if (error.status === 401) {
          if (sessionActive.current) setMessage('Your session ended. Sign in again.')
          sessionActive.current = false
          setAccount(null)
          setSelectedDay(null)
          setSelectedId('')
          setRefreshError('')
        } else {
          setRefreshError(error.message || 'Unable to refresh the dashboard.')
        }
      } finally {
        if (sessionActive.current && !request.signal.aborted) timer = setTimeout(refresh, 5000)
      }
    }
    function refreshVisible() {
      if (document.visibilityState === 'visible') void refresh()
    }
    channel?.addEventListener('message', refresh)
    window.addEventListener('focus', refreshVisible)
    document.addEventListener('visibilitychange', refreshVisible)
    void refresh()
    return () => {
      disposed = true
      controller?.abort()
      clearTimeout(timer)
      channel?.close()
      window.removeEventListener('focus', refreshVisible)
      document.removeEventListener('visibilitychange', refreshVisible)
    }
  }, [revision, selectedDay, selectedId])

  async function signIn(event) {
    event.preventDefault()
    writing.current = true
    sessionCheck.current?.abort()
    const form = event.currentTarget
    const fields = new FormData(form)
    setBusy(true)
    setMessage('')
    try {
      await queueRequest({ method: 'POST', body: { username: fields.get('username'), password: fields.get('password') } })
      sessionActive.current = true
      setAccount(undefined)
      setRefreshError('')
      form.reset()
      reload()
    } catch (error) { setMessage(error.message || 'Unable to sign in.') }
    finally { writing.current = false; setBusy(false) }
  }

  function reload() {
    setMessage('')
    setPublishedVersion(null)
    setRevision((value) => value + 1)
  }

  function selectQueue(panelId, day) {
    setSelectedId(panelId)
    setSelectedDay(day)
    setMessage('')
    setRefreshError('')
    setPublishedVersion(null)
  }

  async function signOut() {
    writing.current = true
    sessionCheck.current?.abort()
    setBusy(true)
    setMessage('')
    try {
      await queueRequest({ method: 'DELETE' })
      sessionActive.current = false
      setAccount(null)
      setSelectedDay(null)
      setSelectedId('')
      setPublishedVersion(null)
    } catch { setMessage('Unable to sign out. Try again.') }
    finally { writing.current = false; setBusy(false); setRevision((value) => value + 1) }
  }

  async function publish(panel, position) {
    writing.current = true
    sessionCheck.current?.abort()
    setBusy(true)
    try {
      const result = await queueRequest({ method: 'PUT', body: { day: account.day, panelId: panel.id, position, version: panel.version } })
      setAccount((current) => current && ({
        ...current,
        panels: current.panels.map((item) => item.id === result.panel.id ? result.panel : item),
      }))
      setPublishedVersion(result.panel.version)
      notifyQueueUpdate()
    } catch (error) {
      if (error.status === 401) {
        sessionActive.current = false
        setAccount(null)
        setSelectedDay(null)
        setSelectedId('')
        setMessage('Your session ended. Sign in again.')
      }
      throw error
    } finally {
      writing.current = false
      setBusy(false)
      setRevision((value) => value + 1)
    }
  }

  async function setRoundVisibility() {
    writing.current = true
    sessionCheck.current?.abort()
    setBusy(true)
    setMessage('')
    try {
      const { roundStarted, activeDay } = await queueRequest({
        method: 'PUT',
        body: { day: account.activeDay ?? account.day, action: account.activeDay ? 'hide-round' : 'start-round' },
      })
      setAccount((current) => current && { ...current, roundStarted: activeDay === current.day, activeDay })
      notifyQueueUpdate(roundStarted)
    } catch (error) { setMessage(error.message || 'Unable to change round visibility.') }
    finally { writing.current = false; setBusy(false); setRevision((value) => value + 1) }
  }

  const panelId = account?.panelId
  const day = account?.day
  const availableDays = account?.panelDays[panelId] ?? []
  const loadingQueue = (selectedId && selectedId !== panelId)
    || (availableDays.includes(selectedDay) && selectedDay !== day)
  const activePanel = account?.panels.find((panel) => panel.id === panelId)
  const group = round2PanelGroups.find((item) => item.panels.some((panel) => panel.id === panelId))
  const info = group?.panels.find((panel) => panel.id === panelId)

  if (account === undefined && !refreshError) return <div className="track-detail ps-index round2-shell round2-signin">
    <div className="round2-login">
      <h1>Round 2 Dashboard</h1>
      <p className="round2-login-subtitle" role="status">Checking your session…</p>
    </div>
  </div>

  if (!account) return <div className="track-detail ps-index round2-shell round2-signin">
    <form className="round2-login" onSubmit={signIn}>
      <h1>Volunteer Login</h1>
      <p className="round2-login-subtitle">Access your assigned panel</p>
      {(message || refreshError) && <p className="round2-notice" role="alert">{message || refreshError}</p>}
        <label>Username<input name="username" autoComplete="username" placeholder="e.g. volunteer1" maxLength={64} required /></label>
        <label>Password<input name="password" type="password" autoComplete="current-password" maxLength={128} required /></label>
        <button className="td-button td-button--red round2-button" disabled={busy}>{busy ? 'Logging in…' : 'Login'}</button>
    </form>
  </div>

  return <div className="track-detail ps-index round2-shell round2-staff">
    <div className="ps-container round2-dashboard">
      <header className="round2-dashboard-header">
        <div className="round2-dashboard-panel">
          <p className="ps-category">{account.role === 'admin' ? 'Admin control' : 'Volunteer control'}</p>
          <h1>{info ? (info.shared ? info.title : info.label === 'Open challenge' ? info.label : `Panel ${info.number}`) : 'Round 2 Dashboard'}</h1>
          {account.role === 'admin' && info && <PanelPicker panelIds={Object.keys(account.panelDays)} selected={info}
            onSelect={(id) => selectQueue(id, day)} disabled={busy} />}
          {account.role === 'volunteer' && info && <div className="round2-assigned-panel">
            <p className="round2-label">{group.title}</p>
            <strong>{info.label} · {info.title}</strong>
          </div>}
        </div>
        <div className="round2-actions">
          <a className="td-button round2-button" href="/round2">Public queue</a>
          <button className="td-button round2-button" type="button" disabled={busy} onClick={reload}>Reload queues</button>
          <button className="td-button round2-button round2-logout" type="button" disabled={busy} onClick={signOut}>Log out</button>
        </div>
      </header>
      {(message || refreshError) && <p className="round2-notice" role="alert">{message || refreshError}</p>}
      {availableDays.length > 0 && <div className="round2-actions round2-day-switch" role="group" aria-label="Queue day">
        {availableDays.map((option) => <button key={option} type="button" className="td-button round2-button"
          aria-pressed={day === option} disabled={busy || Boolean(loadingQueue)}
          onClick={() => selectQueue(panelId, option)}>Day {option}</button>)}
      </div>}
      {loadingQueue ? <p className="round2-note" role="status">{refreshError ? 'Retrying the queue…' : 'Loading queue…'}</p> : <>
      <div className="round2-round-control">
        <p role="status">{account.activeDay ? `Day ${account.activeDay} is live on the public queue.` : 'The public queue is hidden.'}</p>
        {account.role === 'admin' && <button className="td-button td-button--red round2-button"
          type="button" onClick={setRoundVisibility} disabled={busy || (!account.activeDay && !account.panels.some((panel) => panel.teams.length))}>
          {account.activeDay ? 'Hide public queue' : `Start Day ${day}`}
        </button>}
      </div>
        {activePanel && info && availableDays.length > 0 ? <PanelEditor key={`${day}-${activePanel.id}`} panel={activePanel}
          track={group} info={info} busy={busy} published={publishedVersion === activePanel.version}
          publishLocked={account.role === 'volunteer' && account.activeDay !== day} onPublish={publish} />
          : <p className="round2-note">No teams are scheduled for this panel.</p>}
      </>}
    </div>
  </div>
}

function PanelPicker({ panelIds, selected, onSelect, disabled }) {
  const pickerRef = useRef(null)

  useEffect(() => {
    function closeOutside(event) {
      const picker = pickerRef.current
      if (picker?.open && !picker.contains(event.target)) picker.open = false
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [])

  function closePicker(picker) {
    picker.open = false
    picker.querySelector('summary').focus()
  }

  function handleKeys(event) {
    const picker = event.currentTarget
    if (event.key === 'Escape' && picker.open) {
      event.preventDefault()
      closePicker(picker)
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    event.preventDefault()
    picker.open = true
    const options = [...picker.querySelectorAll('button')]
    const index = options.indexOf(event.target)
    const next = index < 0 ? (event.key === 'ArrowDown' ? 0 : options.length - 1)
      : Math.min(options.length - 1, Math.max(0, index + (event.key === 'ArrowDown' ? 1 : -1)))
    options[next]?.focus()
  }

  return <details className="round2-panel-picker" ref={pickerRef} onKeyDown={handleKeys}
    onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false }}>
    <summary>
      <span><span className="round2-label">Panel</span><strong>{selected.label} · {selected.title}</strong></span>
      <span className="round2-picker-chevron" aria-hidden="true" />
    </summary>
    <div className="round2-picker-options" data-lenis-prevent="">
      {round2PanelGroups.map((group) => {
        const options = group.panels.filter((panel) => panelIds.includes(panel.id))
        return options.length > 0 && <section key={group.id} aria-label={group.title}>
          <p className="round2-label">{group.title}</p>
          {options.map((panel) => <button key={panel.id} type="button" aria-current={selected.id === panel.id ? 'true' : undefined} disabled={disabled}
            onClick={() => { closePicker(pickerRef.current); onSelect(panel.id) }}>
            <span className="round2-label">{panel.label}</span><span>{panel.title}</span>
          </button>)}
        </section>
      })}
    </div>
  </details>
}

function PanelEditor({ panel, track, info, busy, published, publishLocked, onPublish }) {
  const [draft, setDraft] = useState(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const position = draft ? draft.position : panel.position
  const staleDraft = draft && draft.version !== panel.version
  const publishDisabled = busy || saving || staleDraft || publishLocked || position === panel.position
  const complete = panel.position === panel.teams.length
  const leaders = getDuplicateTeamLeaders(panel)

  function selectPosition(position) {
    setError('')
    setDraft({ position, version: panel.version })
  }

  async function save(event) {
    event.preventDefault()
    if (publishDisabled) return
    setSaving(true)
    setError('')
    try {
      await onPublish(panel, position)
      setDraft(null)
    } catch (failure) { setError(failure.message || 'Unable to publish.') }
    finally { setSaving(false) }
  }

  return <section className="round2-editor" aria-labelledby="round2-panel-title">
    <div className="round2-panel-heading round2-editor-heading">
      <div>
        <p className="round2-label">Presentation order</p>
        <h2 id="round2-panel-title">Select the team currently presenting</h2>
        <p className="round2-note">{track.title} · {info.title}</p>
      </div>
      <span className="round2-label round2-team-total">{panel.teams.length} {panel.teams.length === 1 ? 'team' : 'teams'}</span>
    </div>
    {panel.teams.length === 0 ? <p className="round2-note">This panel has no scheduled teams.</p> : <>
      <form onSubmit={save}>
        <ul className="round2-editor-teams">
          {panel.teams.map((team, index) => <li key={index}>
            <button className="round2-editor-team" type="button" aria-pressed={index === position} disabled={busy || saving} onClick={() => selectPosition(index)}>
              <span className="round2-label">{String(index + 1).padStart(2, '0')}</span>
              <QueueTeamName name={team} leader={leaders[index]} />
              {index === panel.position ? <span className="round2-label round2-editor-status">On stage</span>
                : index === position && <span className="round2-label round2-editor-status">Selected</span>}
            </button>
          </li>)}
        </ul>
        <div className="round2-actions">
          <button className="td-button round2-button" type="button" aria-pressed={position === null}
            disabled={busy || saving} onClick={() => selectPosition(null)}>Awaiting first team</button>
          <button className="td-button round2-button" type="button" aria-pressed={position === panel.teams.length}
            disabled={busy || saving} onClick={() => selectPosition(panel.teams.length)}>{complete ? 'Panel complete' : 'Mark panel complete'}</button>
        </div>
        {error && <p className="round2-notice" role="alert">{error}</p>}
        {publishLocked && <p className="round2-note" role="status">An admin must start this day before you can publish.</p>}
        {staleDraft && !saving && <p className="round2-notice" role="status">This panel changed. Select a team or status again before publishing.</p>}
        {published && position === panel.position && !error && <p className="round2-publish-status" role="status">Queue position updated.</p>}
        <button className="td-button td-button--red round2-button round2-publish" disabled={publishDisabled}>
          {saving ? 'Publishing…' : position === null ? 'Publish waiting status' : position === panel.teams.length ? 'Publish completion' : 'Publish current team'}
        </button>
      </form>
    </>}
  </section>
}
