import { getTrackResults } from './resultsData.js'
import { allTracks, tracks } from './trackData.js'

const sharedQueueTracks = new Set(['track-4', 'mystartupwave'])

function createPanelGroup(track) {
  const panels = track.problemStatements.map((problem) => ({
    id: `${track.slug}-ps-${problem.problemNumber}`,
    number: problem.problemNumber,
    title: problem.title,
    label: track.briefKind === 'open-challenge' ? 'Open challenge' : `PS ${problem.problemNumber}`,
  }))
  const [first, ...rest] = panels
  return {
    id: track.slug,
    title: track.title,
    numeral: track.numeral,
    panels: sharedQueueTracks.has(track.slug)
      ? [{ ...first, title: track.title, label: 'Shared queue', shared: true, aliases: rest.map((panel) => panel.id) }]
      : panels,
  }
}

const excludedQueueTracks = new Set(['track-1', 'track-5'])

export const retiredRound2PanelIds = tracks
  .filter((track) => excludedQueueTracks.has(track.slug))
  .flatMap((track) => createPanelGroup(track).panels.map((panel) => panel.id))

export const round2Tracks = tracks.filter((track) => !excludedQueueTracks.has(track.slug)).map((track, index) => {
  const groups = (track.subtracks ?? [track]).map(createPanelGroup)
  const path = `/round2/${track.slug}`
  return {
    id: track.slug,
    page: path.slice(1),
    path,
    title: track.title,
    numeral: String(index + 1).padStart(2, '0'),
    groups,
    panels: track.subtracks ? [] : groups[0].panels,
    subtracks: track.subtracks && groups.map((group) => ({
      ...group,
      page: `${path.slice(1)}/${group.id}`,
      path: `${path}/${group.id}`,
      parent: { path, title: track.title },
    })),
  }
})

export const round2PanelGroups = round2Tracks.flatMap((track) => track.groups)
export const round2PanelIds = round2PanelGroups.flatMap((group) => group.panels.map((panel) => panel.id))
export const round2Boards = round2Tracks.flatMap((track) => [track, ...(track.subtracks ?? [])])
const mergedPanelIds = new Map(round2PanelGroups.flatMap(({ panels }) =>
  panels.flatMap((panel) => (panel.aliases ?? []).map((id) => [id, panel.id])),
))
const day1OnlyGroups = new Set(['track-2', 'mystartupwave'])
const day2PanelIds = round2PanelGroups
  .filter((group) => !day1OnlyGroups.has(group.id))
  .flatMap((group) => group.panels.map((panel) => panel.id))

export function getRound2PanelIdsForDay(day) {
  return day === 2 ? day2PanelIds : round2PanelIds
}

export function resolveRound2PanelId(id) {
  return mergedPanelIds.get(id) ?? id
}

export function getRound2Track(page) {
  return round2Boards.find((track) => track.page === page)
}

export function getDuplicateTeamLeaders({ id, teams }) {
  const nameKeys = teams.map((name) => name.toLowerCase().replace(/\s+/g, ''))
  if (new Set(nameKeys).size === teams.length) return []
  const track = allTracks.find((item) => item.problemStatements?.length === 1 && id === `${item.slug}-ps-${item.problemStatements[0].problemNumber}`)
  if (!track) return []
  const results = getTrackResults(track)?.rounds['round-1']?.teams ?? []
  const duplicateNames = new Set(teams.filter((_, index) => {
    const key = nameKeys[index]
    return nameKeys.indexOf(key) !== nameKeys.lastIndexOf(key)
  }))
  const leadersByName = new Map()
  for (const name of duplicateNames) {
    const leaders = results.filter((team) => team.name === name).map((team) => team.leader)
    // Identical names have no separate ID in the schedule. Keep their relative Results order.
    if (leaders.length === teams.filter((team) => team === name).length) leadersByName.set(name, leaders)
  }
  return teams.map((name) => leadersByName.get(name)?.shift())
}
