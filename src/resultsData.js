import { tracks, allTracks } from './trackData.js'

/**
 * Track-wise results data for Code Red '26.
 * Update `rounds` for each track slug when official results are published.
 */
const trackResultsBySlug = {
  'track-1': {
    activeRound: 'round-1',
    rounds: {
      'round-1': {
        label: 'Round 1 · PPT Shortlist',
        publishedOn: '5 December 2026',
        summary: 'Teams shortlisted from Round 1 PPT submissions for Niveus Solutions.',
        teams: [
          { name: 'Latent space', ps: 'PS 01 · AI Modernization' },
          { name: 'XTZ', ps: 'PS 01 · AI Modernization' },
          { name: 'VisionInfinite', ps: 'PS 01 · AI Modernization' },
          { name: 'Lazy Enthusiasts', ps: 'PS 01 · AI Modernization' },
          { name: 'Quadcore', ps: 'PS 01 · AI Modernization' },
          { name: 'synerror', ps: 'PS 01 · AI Modernization' },
          { name: 'StrawHats', ps: 'PS 01 · AI Modernization' },
          { name: 'plot twist', ps: 'PS 01 · AI Modernization' },
          { name: 'Ignite', ps: 'PS 01 · AI Modernization' },
          { name: 'Nexora', ps: 'PS 01 · AI Modernization' },
          { name: 'Nexus', ps: 'PS 01 · AI Modernization' },
          { name: 'Crimson', ps: 'PS 01 · AI Modernization' },
          { name: 'STACK OVERFLOWERS', ps: 'PS 01 · AI Modernization' },
          { name: 'RedKatz', ps: 'PS 01 · AI Modernization' },
          { name: 'NERV', ps: 'PS 01 · AI Modernization' },
          { name: 'Eternals', ps: 'PS 01 · AI Modernization' },
          { name: 'Quantum Pickles', ps: 'PS 01 · AI Modernization' },
          { name: '404 minds', ps: 'PS 01 · AI Modernization' },
          { name: 'Right Folders', ps: 'PS 01 · AI Modernization' },
          { name: 'CodeCraft', ps: 'PS 01 · AI Modernization' },
          { name: 'Nova', ps: 'PS 01 · AI Modernization' },
          { name: 'LARP', ps: 'PS 01 · AI Modernization' },
          { name: 'Ledger Lock', ps: 'PS 01 · AI Modernization' },
          { name: 'CodeSlayers', ps: 'PS 01 · AI Modernization' },
          { name: 'Daytona', ps: 'PS 01 · AI Modernization' },
          { name: 'CognitiveCrew', ps: 'PS 01 · AI Modernization' },
          { name: 'Hackit', ps: 'PS 01 · AI Modernization' },
          { name: 'Larpers', ps: 'PS 02 · AI Incident Investigation' },
          { name: 'Tri-Hard', ps: 'PS 02 · AI Incident Investigation' },
          { name: 'AetherForge', ps: 'PS 02 · AI Incident Investigation' },
          { name: 'Koders', ps: 'PS 02 · AI Incident Investigation' },
          { name: 'Vincitore', ps: 'PS 02 · AI Incident Investigation' },
          { name: 'RootTrace', ps: 'PS 02 · AI Incident Investigation' },
          { name: 'FULCRUM', ps: 'PS 02 · AI Incident Investigation' },
          { name: 'Offscript', ps: 'PS 02 · AI Incident Investigation' },
          { name: '404BRAIN', ps: 'PS 02 · AI Incident Investigation' },
          { name: 'INNOVATORS', ps: 'PS 02 · AI Incident Investigation' },
          { name: 'AfterHours', ps: 'PS 02 · AI Incident Investigation' },
          { name: 'Blur Like Sotong', ps: 'PS 02 · AI Incident Investigation' },
          { name: 'HexaCore', ps: 'PS 02 · AI Incident Investigation' },
          { name: 'Team Zenith', ps: 'PS 02 · AI Incident Investigation' },
          { name: 'Telepath', ps: 'PS 02 · AI Incident Investigation' },
          { name: 'Veronica Protocol', ps: 'PS 02 · AI Incident Investigation' },
          { name: 'TENET', ps: 'PS 02 · AI Incident Investigation' },
          { name: 'winter is coming', ps: 'PS 02 · AI Incident Investigation' },
          { name: 'Respawn', ps: 'PS 02 · AI Incident Investigation' },
          { name: 'Doombots', ps: 'PS 02 · AI Incident Investigation' },
          { name: 'Team Mouse', ps: 'PS 02 · AI Incident Investigation' },
          { name: 'deadline destroyers', ps: 'PS 02 · AI Incident Investigation' },
          { name: 'Orbito Core', ps: 'PS 02 · AI Incident Investigation' },
          { name: 'Apex', ps: 'PS 02 · AI Incident Investigation' },
        ],
      },
      'round-2': {
        label: 'Round 2 · Top Finalists',
        publishedOn: '14 December 2026',
        summary: 'Finalist teams advancing to the 24-hour on-campus finale at BMSIT&M.',
        teams: [],
      },
      finale: {
        label: 'Grand Finale · Winners',
        publishedOn: '29 December 2026',
        summary: 'Final podium winners for the Niveus Solutions track (₹45,000 prize pool).',
        winners: [],
      },
    },
  },
  'track-2': {
    activeRound: 'round-1',
    rounds: {
      'round-1': {
        label: 'Round 1 · PPT Shortlist',
        publishedOn: '5 December 2026',
        summary: 'Teams shortlisted from Round 1 PPT submissions for Cassette Labs.',
        teams: [
          { name: 'QuadNova' },
          { name: 'REVENGERS' },
          { name: 'Enthos' },
          { name: 'Infinity Loop' },
          { name: 'Solenne' },
          { name: 'PATRAO' },
          { name: 'Fantastic 4' },
          { name: 'ChaturShakti' },
          { name: 'RAGNOR' },
          { name: 'ThinkSync' },
          { name: 'Runtime Terror' },
          { name: 'ByteVybe' },
          { name: 'Zenith' },
          { name: 'Run Time Terror' },
          { name: 'Nak muay law' },
          { name: 'Diffusers' },
          { name: 'VAP' },
          { name: 'ShunyaX' },
          { name: 'Squad L' },
          { name: '404' },
          { name: 'Innov8ors' },
          { name: 'CRIMSON CODEX' },
          { name: 'Kassette' },
          { name: 'Ring Zero' },
          { name: 'Docker Ducks' },
          { name: 'Dr DOOM' },
          { name: 'Abhiviraam' },
          { name: 'T.V.A.' },
          { name: 'Hackers in game' },
          { name: 'Ice-cream Brownie' },
          { name: 'ASHWA' },
          { name: 'Chimera' },
          { name: 'ThinkTank' },
          { name: 'TriCode' },
          { name: 'VISOR-X' },
          { name: 'Corsair Devs' },
          { name: 'Infinity Loop' },
          { name: 'CODEVITE' },
          { name: 'Nak Muay Law' },
        ],
      },
      'round-2': {
        label: 'Round 2 · Top Finalists',
        publishedOn: '14 December 2026',
        summary: 'Finalist teams advancing to the 24-hour on-campus finale at BMSIT&M.',
        teams: [],
      },
      finale: {
        label: 'Grand Finale · Winners',
        publishedOn: '29 December 2026',
        summary: 'Final podium winners for the Cassette Labs track (₹25,000 prize pool).',
        winners: [],
      },
    },
  },
  'track-3': {
    activeRound: 'round-1',
    rounds: {
      'round-1': {
        label: 'Round 1 · PPT Shortlist',
        publishedOn: '5 December 2026',
        summary: 'Teams shortlisted from Round 1 PPT submissions for Agnes AI.',
        teams: [
          { name: 'Code Catalyst' },
          { name: 'gg07' },
          { name: 'BYFORGE' },
          { name: 'Fournex' },
          { name: 'Cipher' },
          { name: 'Panchayat' },
          { name: 'Parallax' },
          { name: 'PHOTON' },
          { name: 'TAILWIND' },
          { name: 'Quadra tech' },
          { name: 'Arise' },
          { name: 'Beyond borders' },
          { name: 'BigPickle' },
          { name: 'Cherry Blossom' },
          { name: 'Redline Builders' },
          { name: 'BIG BANG' },
          { name: 'Osama-bin-lagging' },
          { name: 'TECH LARPERS' },
          { name: 'Coders' },
          { name: 'RESONANCE' },
          { name: 'Error-404' },
          { name: 'There Is No PlanB' },
          { name: 'Colour Out' },
          { name: 'The Companions' },
          { name: 'RTX 6090' },
          { name: 'Opps we coded again' },
          { name: 'NI (no intelligence)' },
          { name: 'Obsidian' },
          { name: 'CRIMSON' },
          { name: 'Team 777' },
          { name: 'Team Interstellar' },
          { name: 'High On Caffeine' },
          { name: 'Novacodes' },
          { name: 'Innovison' },
          { name: 'Laal Rang' },
          { name: 'Lunatics' },
          { name: 'Essential Engineers' },
          { name: 'Cicada' },
          { name: 'ModiFY' },
          { name: 'First_Byte' },
          { name: '4NOT4' },
        ],
      },
      'round-2': {
        label: 'Round 2 · Top Finalists',
        publishedOn: '14 December 2026',
        summary: 'Finalist teams advancing to the 24-hour on-campus finale at BMSIT&M.',
        teams: [],
      },
      finale: {
        label: 'Grand Finale · Winners',
        publishedOn: '29 December 2026',
        summary: 'Final podium winners for the Agnes AI track (₹45,000 prize pool).',
        winners: [],
      },
    },
  },
  'track-4': {
    activeRound: 'round-1',
    rounds: {
      'round-1': {
        label: 'Round 1 · PPT Shortlist',
        publishedOn: '5 December 2026',
        summary: 'Teams shortlisted from Round 1 PPT submissions for XP Robotics.',
        teams: [
          { name: 'Degrees of Freedom', ps: 'PS 01 · World Model Based Robotic Sorting' },
          { name: 'Naanga Naalu Per', ps: 'PS 01 · World Model Based Robotic Sorting' },
          { name: 'Runtime Error', ps: 'PS 01 · World Model Based Robotic Sorting' },
          { name: 'Plotwist', ps: 'PS 01 · World Model Based Robotic Sorting' },
          { name: 'Trydan', ps: 'PS 01 · World Model Based Robotic Sorting' },
          { name: 'The Trio', ps: 'PS 01 · World Model Based Robotic Sorting' },
          { name: 'Allium', ps: 'PS 02 · Human Video to Humanoid Skill Adaptation' },
          { name: 'Vortex', ps: 'PS 02 · Human Video to Humanoid Skill Adaptation' },
          { name: 'HoneyPot', ps: 'PS 02 · Human Video to Humanoid Skill Adaptation' },
        ],
      },
      'round-2': {
        label: 'Round 2 · Top Finalists',
        publishedOn: '14 December 2026',
        summary: 'Finalist teams advancing to the 24-hour on-campus finale at BMSIT&M.',
        teams: [],
      },
      finale: {
        label: 'Grand Finale · Winners',
        publishedOn: '29 December 2026',
        summary: 'Final podium winners for the XP Robotics track (₹25,000 prize pool).',
        winners: [],
      },
    },
  },
  'track-5': {
    comingSoon: true,
    comingSoonMessage: 'Due to huge number of submissions for Unisys Track, we will need more time to evaluate them. Will let you know as soon as the results are out.',
    activeRound: 'round-1',
    rounds: {
      'round-1': {
        label: 'Round 1 · PPT Shortlist',
        publishedOn: 'TBA',
        summary: 'Results for Unisys are coming soon.',
        teams: [],
      },
    },
  },
  'think-robotics': {
    activeRound: 'round-1',
    rounds: {
      'round-1': {
        label: 'Round 1 · PPT Shortlist',
        publishedOn: '5 December 2026',
        summary: 'Teams shortlisted from Round 1 PPT submissions for Think Robotics.',
        teams: [
          { name: 'Team Deadlock' },
          { name: 'VISION' },
          { name: 'MARSZ' },
          { name: 'RIZEN' },
          { name: 'Matrix' },
          { name: 'Ryan' },
          { name: 'NamrataNation' },
          { name: 'TEAM QuadCore313' },
          { name: 'TrojanHorse' },
          { name: 'ColdBoot' },
        ],
      },
      'round-2': {
        label: 'Round 2 · Top Finalists',
        publishedOn: '14 December 2026',
        summary: 'Finalist teams advancing to the 24-hour on-campus finale at BMSIT&M.',
        teams: [],
      },
      finale: {
        label: 'Grand Finale · Winners',
        publishedOn: '29 December 2026',
        summary: 'Final podium winners for the Think Robotics startup track.',
        winners: [],
      },
    },
  },
  mystartupwave: {
    activeRound: 'round-1',
    rounds: {
      'round-1': {
        label: 'Round 1 · PPT Shortlist',
        publishedOn: '5 December 2026',
        summary: 'Teams shortlisted from Round 1 PPT submissions for MyStartupWave.',
        teams: [
          { name: 'AKATSUKI LABS', ps: 'PS 01 · Reverse Engineer Anything' },
          { name: 'up_late', ps: 'PS 01 · Reverse Engineer Anything' },
          { name: 'Game Of Codes', ps: 'PS 01 · Reverse Engineer Anything' },
          { name: 'Mountain Dew', ps: 'PS 02 · The Perfect Fit' },
          { name: 'MODIfication', ps: 'PS 02 · The Perfect Fit' },
          { name: 'Jarvis 2.0', ps: 'PS 02 · The Perfect Fit' },
          { name: 'Gensis', ps: 'PS 02 · The Perfect Fit' },
          { name: 'Health Warriors', ps: 'PS 02 · The Perfect Fit' },
          { name: 'Backpropagators', ps: 'PS 02 · The Perfect Fit' },
          { name: 'Binary Bandits', ps: 'PS 02 · The Perfect Fit' },
          { name: 'CodeCrafters', ps: 'PS 02 · The Perfect Fit' },
          { name: 'Zepto boys', ps: 'PS 02 · The Perfect Fit' },
          { name: 'Team Null pointers', ps: 'PS 02 · The Perfect Fit' },
        ],
      },
      'round-2': {
        label: 'Round 2 · Top Finalists',
        publishedOn: '14 December 2026',
        summary: 'Finalist teams advancing to the 24-hour on-campus finale at BMSIT&M.',
        teams: [],
      },
      finale: {
        label: 'Grand Finale · Winners',
        publishedOn: '29 December 2026',
        summary: 'Final podium winners for the MyStartupWave startup track.',
        winners: [],
      },
    },
  },
  'sahasranshu-technologies': {
    activeRound: 'round-1',
    rounds: {
      'round-1': {
        label: 'Round 1 · PPT Shortlist',
        publishedOn: '5 December 2026',
        summary: 'Teams shortlisted from Round 1 PPT submissions for Sahasranshu Technologies.',
        teams: [
          { name: 'Doomsday' },
          { name: '4Flaps' },
          { name: 'Seven' },
          { name: 'RedVoltage' },
          { name: 'Car Parking' },
        ],
      },
      'round-2': {
        label: 'Round 2 · Top Finalists',
        publishedOn: '14 December 2026',
        summary: 'Finalist teams advancing to the 24-hour on-campus finale at BMSIT&M.',
        teams: [],
      },
      finale: {
        label: 'Grand Finale · Winners',
        publishedOn: '29 December 2026',
        summary: 'Final podium winners for the Sahasranshu Technologies startup track.',
        winners: [],
      },
    },
  },
  galent: {
    activeRound: 'round-1',
    rounds: {
      'round-1': {
        label: 'Round 1 · PPT Shortlist',
        publishedOn: '5 December 2026',
        summary: 'Teams shortlisted from Round 1 PPT submissions for Galent.',
        teams: [
          { name: 'Sheru.dev' },
          { name: 'BlueWhale' },
          { name: 'Goblin gang' },
          { name: 'TechSparkz' },
          { name: 'InnovX' },
          { name: 'TraceForge' },
          { name: 'TECHVANTA' },
          { name: 'CacheHit' },
          { name: 'Jobless' },
          { name: 'Dexter' },
          { name: 'Drift' },
          { name: 'Edge_case' },
          { name: 'ZAEMON SQUAD' },
          { name: 'supacoders' },
          { name: 'Team Bhrigu' },
          { name: 'TECH EXPLORERS' },
        ],
      },
      'round-2': {
        label: 'Round 2 · Top Finalists',
        publishedOn: '14 December 2026',
        summary: 'Finalist teams advancing to the 24-hour on-campus finale at BMSIT&M.',
        teams: [],
      },
      finale: {
        label: 'Grand Finale · Winners',
        publishedOn: '29 December 2026',
        summary: 'Final podium winners for the Galent startup track.',
        winners: [],
      },
    },
  },
}

const toResultsPage = (trackPage) => trackPage.replace(/^tracks/, 'results')

export function getTrackResults(track) {
  return trackResultsBySlug[track.slug] || null
}

export function getTrackShortlistCount(track) {
  if (track.subtracks?.length) {
    return track.subtracks.reduce((sum, subtrack) => sum + getTrackShortlistCount(subtrack), 0)
  }
  const entry = getTrackResults(track)
  if (!entry) return 0
  const round = entry.rounds[entry.activeRound]
  return round?.teams?.length || round?.winners?.length || 0
}

export const mainResultTracks = tracks

export const resultsRoutes = allTracks.map(track => ({
  page: toResultsPage(track.page),
  path: `/${toResultsPage(track.page)}`,
  track,
  resultsPage: toResultsPage(track.page),
  resultsPath: `/${toResultsPage(track.page)}`,
  parentResultsPage: track.startupParent ? toResultsPage(track.startupParent.page) : null,
  parentResultsPath: track.startupParent ? `/${toResultsPage(track.startupParent.page)}` : null,
}))

export const getResultsRoute = (page) => resultsRoutes.find(route => route.page === page)

export function getResultsLinkForTrack(track) {
  return {
    page: toResultsPage(track.page),
    path: `/${toResultsPage(track.page)}`,
  }
}
