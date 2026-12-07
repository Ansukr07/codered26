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
          { name: 'Latent space', ps: 'PS 01 · AI Modernization', leader: 'Sadiya' },
          { name: 'XTZ', ps: 'PS 01 · AI Modernization', leader: 'Satyanand kumar' },
          { name: 'VisionInfinite', ps: 'PS 01 · AI Modernization', leader: 'Priyanka G P' },
          { name: 'Lazy Enthusiasts', ps: 'PS 01 · AI Modernization', leader: 'K P VIKAS' },
          { name: 'Quadcore', ps: 'PS 01 · AI Modernization', leader: 'Shreyas Reddy CS' },
          { name: 'synerror', ps: 'PS 01 · AI Modernization', leader: 'sindhu bavana ganta' },
          { name: 'StrawHats', ps: 'PS 01 · AI Modernization', leader: 'Bhuvanesh D' },
          { name: 'plot twist', ps: 'PS 01 · AI Modernization', leader: 'Chirantan Samuel Chetan' },
          { name: 'Ignite', ps: 'PS 01 · AI Modernization', leader: 'Kezia Jose' },
          { name: 'Nexora', ps: 'PS 01 · AI Modernization', leader: 'Gaurav Ranjan' },
          { name: 'Nexus', ps: 'PS 01 · AI Modernization', leader: 'Mohammed Hadi Shareef' },
          { name: 'Crimson', ps: 'PS 01 · AI Modernization', leader: 'Roshini M Kavell' },
          { name: 'STACK OVERFLOWERS', ps: 'PS 01 · AI Modernization', leader: 'Abhinav Om' },
          { name: 'RedKatz', ps: 'PS 01 · AI Modernization', leader: 'Rahul C Araganji' },
          { name: 'NERV', ps: 'PS 01 · AI Modernization', leader: 'Liktih J' },
          { name: 'Eternals', ps: 'PS 01 · AI Modernization', leader: 'Manvil G Shetty' },
          { name: 'Quantum Pickles', ps: 'PS 01 · AI Modernization', leader: 'Rohith S Panchamukhi' },
          { name: '404 minds', ps: 'PS 01 · AI Modernization', leader: 'Shweta Policepatil' },
          { name: 'Right Folders', ps: 'PS 01 · AI Modernization', leader: 'Ruturaj' },
          { name: 'CodeCraft', ps: 'PS 01 · AI Modernization', leader: 'Rashmi K' },
          { name: 'Nova', ps: 'PS 01 · AI Modernization', leader: 'Luzain Sara Mansoor' },
          { name: 'LARP', ps: 'PS 01 · AI Modernization', leader: 'Jeeva' },
          { name: 'Ledger Lock', ps: 'PS 01 · AI Modernization', leader: 'Aditya Yalagoor' },
          { name: 'CodeSlayers', ps: 'PS 01 · AI Modernization', leader: 'Kamalesh K' },
          { name: 'Daytona', ps: 'PS 01 · AI Modernization', leader: 'Arnav Paniya' },
          { name: 'CognitiveCrew', ps: 'PS 01 · AI Modernization', leader: 'Vedansh Singh' },
          { name: 'Hackit', ps: 'PS 01 · AI Modernization', leader: 'Aamna Razvi' },
          { name: 'Larpers', ps: 'PS 02 · AI Incident Investigation', leader: 'Vandit Menghani' },
          { name: 'Tri-Hard', ps: 'PS 02 · AI Incident Investigation', leader: 'Mahithaa M' },
          { name: 'AetherForge', ps: 'PS 02 · AI Incident Investigation', leader: 'Anandsingh Rajput' },
          { name: 'Koders', ps: 'PS 02 · AI Incident Investigation', leader: 'Sathvik Shambu' },
          { name: 'Vincitore', ps: 'PS 02 · AI Incident Investigation', leader: 'Suman Bhat' },
          { name: 'RootTrace', ps: 'PS 02 · AI Incident Investigation', leader: 'Abhishek Adiga TR' },
          { name: 'FULCRUM', ps: 'PS 02 · AI Incident Investigation', leader: 'shree harsha' },
          { name: 'Offscript', ps: 'PS 02 · AI Incident Investigation', leader: 'Spandana B S' },
          { name: '404BRAIN', ps: 'PS 02 · AI Incident Investigation', leader: 'Raushan Kumar Sah' },
          { name: 'INNOVATORS', ps: 'PS 02 · AI Incident Investigation', leader: 'Rahul Mandal' },
          { name: 'AfterHours', ps: 'PS 02 · AI Incident Investigation', leader: 'Sushruth Kumar M B' },
          { name: 'Blur Like Sotong', ps: 'PS 02 · AI Incident Investigation', leader: 'Kushagra Tewari' },
          { name: 'HexaCore', ps: 'PS 02 · AI Incident Investigation', leader: 'Sameer Barala' },
          { name: 'Team Zenith', ps: 'PS 02 · AI Incident Investigation', leader: 'Yashas arvind' },
          { name: 'Telepath', ps: 'PS 02 · AI Incident Investigation', leader: 'Adarsh Kumar' },
          { name: 'Veronica Protocol', ps: 'PS 02 · AI Incident Investigation', leader: 'Pranathi Shetty' },
          { name: 'TENET', ps: 'PS 02 · AI Incident Investigation', leader: 'Satvika Prashanth Hiremath' },
          { name: 'winter is coming', ps: 'PS 02 · AI Incident Investigation', leader: 'nirbhay kumar' },
          { name: 'Respawn', ps: 'PS 02 · AI Incident Investigation', leader: 'Anshul Pawar' },
          { name: 'Doombots', ps: 'PS 02 · AI Incident Investigation', leader: 'Advaith Badam' },
          { name: 'Team Mouse', ps: 'PS 02 · AI Incident Investigation', leader: 'Vijay Kumar' },
          { name: 'deadline destroyers', ps: 'PS 02 · AI Incident Investigation', leader: 'Stuthi Mathapati' },
          { name: 'Orbito Core', ps: 'PS 02 · AI Incident Investigation', leader: 'Anushka Uppin' },
          { name: 'Apex', ps: 'PS 02 · AI Incident Investigation', leader: 'Meghna Sahu' },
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
          { name: 'QuadNova', leader: 'Devansh Gupta' },
          { name: 'REVENGERS', leader: 'Keshav Jha' },
          { name: 'Enthos', leader: 'Jiten Singh K' },
          { name: 'Infinity Loop', leader: 'Deekshitha R' },
          { name: 'Solenne', leader: 'Kusumitha BS' },
          { name: 'PATRAO', leader: 'Adiraj naik' },
          { name: 'Fantastic 4', leader: 'Arnav Konjeti' },
          { name: 'ChaturShakti', leader: 'Ashwini Shridhar' },
          { name: 'RAGNOR', leader: 'Udit Kumar' },
          { name: 'ThinkSync', leader: 'Chaithanya' },
          { name: 'Runtime Terror', leader: 'Jash Kapopara' },
          { name: 'ByteVybe', leader: 'Adithya' },
          { name: 'Zenith', leader: 'Vashisht Patel' },
          { name: 'Run Time Terror', leader: 'Pratyush Visu' },
          { name: 'Nak muay law', leader: 'Syed Mustafa' },
          { name: 'Diffusers', leader: 'Subash Kumar Sah' },
          { name: 'VAP', leader: 'Vishal M' },
          { name: 'ShunyaX', leader: 'MONICA B' },
          { name: 'Squad L', leader: 'Srikar Maringanti' },
          { name: '404', leader: 'Rishik M' },
          { name: 'Innov8ors', leader: 'Thanusha HV' },
          { name: 'CRIMSON CODEX', leader: 'S MOHAMMED Kaif' },
          { name: 'Kassette', leader: 'Ayush Yadav' },
          { name: 'Ring Zero', leader: 'Ankush Kumar' },
          { name: 'Docker Ducks', leader: 'Abhinav Saraswat' },
          { name: 'Dr DOOM', leader: 'Subhash Kashyap K H' },
          { name: 'Abhiviraam', leader: 'Ronit Kapar' },
          { name: 'T.V.A.', leader: 'M MD ABRAR' },
          { name: 'Hackers in game', leader: 'Rohith P' },
          { name: 'Ice-cream Brownie', leader: 'Prashanth Manjunath Chinagi' },
          { name: 'ASHWA', leader: 'Ganga Bhagirathi N' },
          { name: 'Chimera', leader: 'Riya Sindgi' },
          { name: 'ThinkTank', leader: 'Likitha L' },
          { name: 'TriCode', leader: 'Sinchana K Rao' },
          { name: 'VISOR-X', leader: 'Sahil Hussain' },
          { name: 'Corsair Devs', leader: 'Md Danish Ali' },
          { name: 'Infinity Loop', leader: 'Shaik Mohammad Kalim Akmal' },
          { name: 'CODEVITE', leader: 'Tharun D' },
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
          { name: 'Code Catalyst', leader: 'Pratheek M' },
          { name: 'gg07', leader: 'Pratham R' },
          { name: 'BYFORGE', leader: 'YASHWINI PRIYA PRABHU' },
          { name: 'Fournex', leader: 'Spandana Ht' },
          { name: 'Cipher', leader: 'Sarthak Patil' },
          { name: 'Panchayat', leader: 'Kumar Harsh' },
          { name: 'Parallax', leader: 'Swaroop Patil' },
          { name: 'PHOTON', leader: 'Pratham Sarawad' },
          { name: 'TAILWIND', leader: 'Anish Pant' },
          { name: 'Quadra tech', leader: 'Avinash k' },
          { name: 'Arise', leader: 'Sumit Singh' },
          { name: 'Beyond borders', leader: 'Meghana S' },
          { name: 'BigPickle', leader: 'Suraj Kunwar' },
          { name: 'Cherry Blossom', leader: 'Shambhavi Sinha' },
          { name: 'Redline Builders', leader: 'Dhanyashree A P' },
          { name: 'BIG BANG', leader: 'M RAJKUMAR' },
          { name: 'Osama-bin-lagging', leader: 'Jagruthi Reddy B' },
          { name: 'TECH LARPERS', leader: 'Aman Mishra' },
          { name: 'Coders', leader: 'Maheswari L' },
          { name: 'RESONANCE', leader: 'Harika Vinod' },
          { name: 'Error-404', leader: 'Ankesh Kumar' },
          { name: 'There Is No PlanB', leader: 'Ishwar Gulati' },
          { name: 'Colour Out', leader: 'Tejal Singh' },
          { name: 'The Companions', leader: 'Shashwat Prakash' },
          { name: 'RTX 6090', leader: 'Shufwath Raqeeb S' },
          { name: 'Opps we coded again', leader: 'D Mitthun' },
          { name: 'NI (no intelligence)', leader: 'Raju M' },
          { name: 'Obsidian', leader: 'Prateek TH' },
          { name: 'CRIMSON', leader: 'SAHIL DAGAR' },
          { name: 'Team 777', leader: 'Chakshu reddy' },
          { name: 'Team Interstellar', leader: 'Seemanth U K' },
          { name: 'High On Caffeine', leader: 'Jashanpreet Singh' },
          { name: 'Novacodes', leader: 'Sana Afiya' },
          { name: 'Innovison', leader: 'Garvit Sarna' },
          { name: 'Laal Rang', leader: 'Ojas Kumar' },
          { name: 'Lunatics', leader: 'Samarth Pasalkar' },
          { name: 'Essential Engineers', leader: 'J Bhuvanesh' },
          { name: 'Cicada', leader: 'Tejas S S' },
          { name: 'ModiFY', leader: 'Aditya Banerjee' },
          { name: 'First_Byte', leader: 'Rohan Prabhu' },
          { name: '4NOT4', leader: 'Shradha Basavaraj Hurakadli' },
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
          { name: 'Degrees of Freedom', ps: 'PS 01 · World Model Based Robotic Sorting', leader: 'Nikhil Arimakala' },
          { name: 'Naanga Naalu Per', ps: 'PS 01 · World Model Based Robotic Sorting', leader: 'Vedanth K' },
          { name: 'Runtime Error', ps: 'PS 01 · World Model Based Robotic Sorting', leader: 'Peehu Agrawal' },
          { name: 'Plotwist', ps: 'PS 01 · World Model Based Robotic Sorting', leader: 'Edward C Daison' },
          { name: 'Trydan', ps: 'PS 01 · World Model Based Robotic Sorting', leader: 'Sugam Saud' },
          { name: 'The Trio', ps: 'PS 01 · World Model Based Robotic Sorting', leader: 'GOWRI G PATIL' },
          { name: 'Allium', ps: 'PS 02 · Human Video to Humanoid Skill Adaptation', leader: 'Surabhi Nadig' },
          { name: 'Vortex', ps: 'PS 02 · Human Video to Humanoid Skill Adaptation', leader: 'M Hasini M' },
          { name: 'HoneyPot', ps: 'PS 02 · Human Video to Humanoid Skill Adaptation', leader: 'Ahmed Umar' },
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
          { name: 'Team Deadlock', leader: 'Sairatan Kadam' },
          { name: 'VISION', leader: 'Wamika Varada' },
          { name: 'MARSZ', leader: 'Milind Kaithwas' },
          { name: 'RIZEN', leader: 'Shruthika M' },
          { name: 'Matrix', leader: 'Harinandan N' },
          { name: 'Aera', leader: 'Ryan' },
          { name: 'NamrataNation', leader: 'Kshitiz' },
          { name: 'TEAM QuadCore313', leader: 'MOHAMMED MERAJ KHAN' },
          { name: 'TrojanHorse', leader: 'Kamal Nath Mallick' },
          { name: 'ColdBoot', leader: 'B R PANKAJ KUMAR' },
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
          { name: 'AKATSUKI LABS', ps: 'PS 01 · Catalog Genius', leader: 'N Suhas' },
          { name: 'up_late', ps: 'PS 01 · Catalog Genius', leader: 'Moulya Mallikarjun' },
          { name: 'Game Of Codes', ps: 'PS 01 · Catalog Genius', leader: 'Vignesh Vellore Venkatesh' },
          { name: 'Mountain Dew', ps: 'PS 02 · HyperSpeed Quick Commerce', leader: 'Lakshita Didwania' },
          { name: 'MODIfication', ps: 'PS 02 · HyperSpeed Quick Commerce', leader: 'Bhavya Chawat' },
          { name: 'Jarvis 2.0', ps: 'PS 02 · HyperSpeed Quick Commerce', leader: 'Saksham Jha' },
          { name: 'Gensis', ps: 'PS 02 · HyperSpeed Quick Commerce', leader: 'Vaibhav Dade' },
          { name: 'Health Warriors', ps: 'PS 02 · HyperSpeed Quick Commerce', leader: 'Devpriya Saini' },
          { name: 'Backpropagators', ps: 'PS 02 · HyperSpeed Quick Commerce', leader: 'Maheshwar Shyam' },
          { name: 'Binary Bandits', ps: 'PS 02 · HyperSpeed Quick Commerce', leader: 'Adi Litoria' },
          { name: 'CodeCrafters', ps: 'PS 02 · HyperSpeed Quick Commerce', leader: 'ADIT GUPTA' },
          { name: 'Zepto boys', ps: 'PS 02 · HyperSpeed Quick Commerce', leader: 'Harshil Sharma' },
          { name: 'Team Null pointers', ps: 'PS 02 · HyperSpeed Quick Commerce', leader: 'Mustafa Vora' },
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
          { name: 'Doomsday', leader: 'Adhya Bhat M' },
          { name: '4Flaps', leader: 'Nisarga H' },
          { name: 'Seven', leader: 'Anushka Kharatmol' },
          { name: 'RedVoltage', leader: 'Bhuvan S Nadagouda' },
          { name: 'Car Parking', leader: 'Harsh Shrivastav' },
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
          { name: 'Sheru.dev', leader: 'Bhrugu Sarma Thotapalli' },
          { name: 'BlueWhale', leader: 'ROHAN GOWDA V' },
          { name: 'Goblin gang', leader: 'Nishant Kabburi' },
          { name: 'TechSparkz', leader: 'Ranjith Kumar G' },
          { name: 'InnovX', leader: 'Samyuktha G Gowda' },
          { name: 'TraceForge', leader: 'Priyanshu Karmakar' },
          { name: 'TECHVANTA', leader: 'Mukesh Kumar Poddar' },
          { name: 'CacheHit', leader: 'Abhigyan' },
          { name: 'Jobless', leader: 'Giridhar Vaishnav' },
          { name: 'Dexter', leader: 'ashutosh bhatt' },
          { name: 'Drift', leader: 'Shreyas Malgi' },
          { name: 'Edge_case', leader: 'Yashika R' },
          { name: 'ZAEMON SQUAD', leader: 'V NANDA KISHORE NAIK' },
          { name: 'supacoders', leader: 'Aaraw Raj' },
          { name: 'Team Bhrigu', leader: 'TEJAS M' },
          { name: 'TECH EXPLORERS', leader: 'Venkatesh D' },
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
