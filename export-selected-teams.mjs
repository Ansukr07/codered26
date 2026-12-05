import fs from 'node:fs'
import { allTracks } from './src/trackData.js'
import { getTrackResults } from './src/resultsData.js'

const quote = value => `"${String(value ?? '').replaceAll('"', '""')}"`
const rows = [['track', 'team', 'problem_statement']]
for (const track of allTracks) {
  const result = getTrackResults(track)
  if (!result) continue
  for (const team of result.rounds[result.activeRound]?.teams ?? []) {
    rows.push([track.title, team.name, team.ps])
  }
}
fs.writeFileSync('selected-teams-by-track.csv', '\uFEFF' + rows.map(row => row.map(quote).join(',')).join('\r\n') + '\r\n')
console.log(`${rows.length - 1} teams across ${new Set(rows.slice(1).map(row => row[0])).size} tracks`)
