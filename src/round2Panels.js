import { tracks } from './trackData.js'

function createPanelGroup(track) {
  return {
    id: track.slug,
    title: track.title,
    numeral: track.numeral,
    panels: track.problemStatements.map((problem) => ({
      id: `${track.slug}-ps-${problem.problemNumber}`,
      number: problem.problemNumber,
      title: problem.title,
      label: track.briefKind === 'open-challenge' ? 'Open challenge' : `PS ${problem.problemNumber}`,
    })),
  }
}

export const round2Tracks = tracks.map((track) => {
  const groups = (track.subtracks ?? [track]).map(createPanelGroup)
  const path = `/round2/${track.slug}`
  return {
    id: track.slug,
    page: path.slice(1),
    path,
    title: track.title,
    numeral: track.numeral,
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

export function getRound2Track(page) {
  return round2Boards.find((track) => track.page === page)
}
