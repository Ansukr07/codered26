import { trackRoutes } from './trackData.js'
import { resultsRoutes } from './resultsData.js'
import { round2Boards } from './round2Panels.js'

export const siteUrl = 'https://www.codered26.xyz'
export const browserTabTitle = 'Code Red 2026 | National Level Hackathon in Bengaluru | BMSIT&M'
const trackPageTitle = ({ kind, track, brief }) => {
  if (kind === 'brief') return `${brief.fullTitle || brief.title} — ${track.title} ${track.briefKind === 'open-challenge' ? 'Open Challenge' : `PS ${brief.problemNumber}`} | Code Red 2026`
  if (kind === 'problems') return `${track.title} — ${track.subtracks?.length ? 'Company Tracks' : track.briefKind === 'open-challenge' ? 'Open Challenge' : 'Challenges'} | Code Red 2026`
  return `${track.title} — ${track.startupParent ? 'Startup Track' : `Track ${track.numeral}`} | Code Red 2026`
}
export const pages = {
  ...Object.fromEntries(trackRoutes.map(route => [route.page, {
    path: route.path,
    title: trackPageTitle(route),
    description: (route.brief || route.track).summary,
    isMock: (route.brief || route.track).isMock,
  }])),
  ...Object.fromEntries(resultsRoutes.map(route => [route.page, {
    path: route.path,
    title: `${route.track.title} Results — ${route.track.startupParent ? 'Startup Track' : `Track ${route.track.numeral}`} | Code Red 2026`,
    description: `Official Code Red 2026 shortlisted teams, finalists, and winners for the ${route.track.title} track.`,
  }])),
  ...Object.fromEntries(round2Boards.map(track => [track.page, {
    path: track.path,
    title: `${track.title} Round 2 Queue | Code Red 2026`,
    description: track.subtracks ? 'Choose one of the four Code Red 2026 startup tracks to view its Round 2 judging panels.'
      : `Follow the live Code Red 2026 Round 2 judging panels for ${track.title}.`,
  }])),
  home: { path: '/', title: 'Code Red 2026 | National Level Hackathon in Bengaluru | BMSIT&M', description: 'Join Code Red 2026, E-Cell BMSIT&M’s national 24-hour product sprint in Bengaluru on 28–29 December. Teams of 3–4 compete for a ₹2,25,000+ prize pool.' },
  about: { path: '/about', title: 'About Code Red 2026 | BMSIT&M Product Sprint', description: 'Discover Code Red 2026 at BMSIT&M, Bengaluru: a national student product development sprint, online selection rounds and a 24-hour offline finale.' },
  tracks: { path: '/tracks', title: 'Tracks & Challenges | Code Red 2026', description: 'Explore Niveus Solutions, Cassette Labs, Agnes AI, XP Robotics, Unisys and Startup Track. Startup companies include Think Robotics, MyStartupWave, Sahasranshu Technologies and Galent.' },
  results: { path: '/results', title: 'Track Results | Code Red 2026', description: 'View official Code Red 2026 results, shortlisted teams, finalists, and winners across all challenge tracks.' },
  round2: { path: '/round2', title: 'Round 2 Queue | Code Red 2026', description: 'See the current and upcoming teams for each Code Red 2026 Round 2 judging panel.' },
  admin: { path: '/admin', title: 'Round 2 Staff | Code Red 2026', description: 'Sign in to manage Code Red 2026 judging queues.', noIndex: true },
  prizes: { path: '/prizes', title: '₹2,25,000+ Prize Pool | Code Red 2026', description: 'See prizes and awards for Code Red 2026, the national 24-hour product development sprint at BMSIT&M, Bengaluru, with a total ₹2,25,000+ prize pool.' },
  'participant-perks': { path: '/participant-perks', title: 'Exclusive Participant Perks | Code Red 2026', description: 'Explore exclusive AI credits, custom model training, .XYZ domains, and Fueler portfolio tools available to Code Red 2026 participants.' },
  perks: { path: '/perks', title: 'Exclusive Participant Perks | Code Red 2026', description: 'Explore exclusive AI credits, custom model training, .XYZ domains, and Fueler portfolio tools available to Code Red 2026 participants.' },
  'prize-split': { path: '/prize-split', title: 'Full Prize Split & Distribution | Code Red 2026', description: 'See the full prize distribution and track prize split for Code Red 2026 at BMSIT&M, Bengaluru.' },
  schedule: { path: '/schedule', title: 'Schedule & Timeline | Code Red 2026', description: 'See the Code Red 2026 schedule, from registration and online evaluation rounds to the 24-hour grand finale at BMSIT&M, Bengaluru.' },
  'previous-editions': { path: '/previous-editions', title: 'Previous Editions | Code Red 2026', description: 'Explore moments from previous Code Red editions: student teams building projects, presenting to judges and celebrating at BMSIT&M, Bengaluru.' },
  partners: { path: '/partners', title: 'Partners | Code Red 2026 at BMSIT&M', description: 'Meet the partners supporting student builders at BMSIT&M’s national product development sprint, Code Red 2026.' },
  team: { path: '/team', title: 'Meet the Team | Code Red 2026', description: 'Meet the student team behind Code Red 2026 at BMSIT&M, from coordinators to technology, design, marketing, events, relations, content and media.' },
  faq: { path: '/faq', title: 'Eligibility, Team Size, Fees & FAQs | Code Red 2026', description: 'Find Code Red 2026 answers about student eligibility, teams of 3–4, registration fees, hardware, hospitality and the 28–29 December finale in Bengaluru.' },
  notFound: { path: '/404', title: 'Page Not Found | Code Red 2026', description: 'This page could not be found. Explore Code Red 2026’s event details, tracks, prizes and frequently asked questions.' },
}

export const isIndexable = (page) => page !== 'notFound' && !pages[page].isMock && !pages[page].noIndex

export function structuredData(page) {
  const url = siteUrl + pages[page].path
  const organization = { '@type': 'Organization', '@id': `${siteUrl}/#organizer`, name: 'E-Cell BMSIT&M', email: 'ecell@bmsit.in', sameAs: ['https://www.instagram.com/ecell.bmsit/', 'https://www.linkedin.com/company/ecellbmsit/'] }
  const graph = [organization, { '@type': 'WebSite', '@id': `${siteUrl}/#website`, name: 'Code Red 2026', url: `${siteUrl}/`, publisher: { '@id': organization['@id'] } }, { '@type': 'WebPage', '@id': url, url, name: pages[page].title, description: pages[page].description, isPartOf: { '@id': `${siteUrl}/#website` } }]
  if (page === 'home') graph.push({ '@type': 'Event', '@id': `${siteUrl}/#event`, name: 'Code Red 2026', description: pages.home.description, url: `${siteUrl}/`, startDate: '2026-12-28', endDate: '2026-12-29', eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', image: [`${siteUrl}/images/group1.webp`], organizer: { '@id': organization['@id'] }, location: { '@type': 'Place', name: 'BMS Institute of Technology & Management', address: { '@type': 'PostalAddress', streetAddress: 'Doddaballapur Main Road, Avalahalli, Yelahanka', addressLocality: 'Bengaluru', addressRegion: 'Karnataka', postalCode: '560064', addressCountry: 'IN' } } })
  return { '@context': 'https://schema.org', '@graph': graph }
}

export function updateSeo(page) {
  const info = pages[page]
  document.title = browserTabTitle
  const setMeta = (attribute, name, content) => {
    let element = document.head.querySelector(`meta[${attribute}="${name}"]`)
    if (!element) { element = document.createElement('meta'); element.setAttribute(attribute, name); document.head.appendChild(element) }
    element.content = content
  }
  setMeta('name', 'description', info.description)
  setMeta('name', 'robots', isIndexable(page) ? 'index, follow, max-image-preview:large' : 'noindex, follow')
  for (const [name, value] of Object.entries({ 'og:title': info.title, 'og:description': info.description, 'og:url': siteUrl + info.path })) setMeta('property', name, value)
  setMeta('name', 'twitter:title', info.title)
  setMeta('name', 'twitter:description', info.description)
  let canonical = document.head.querySelector('link[rel="canonical"]')
  if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical) }
  canonical.href = siteUrl + info.path
  let schema = document.getElementById('site-schema')
  if (!schema) { schema = document.createElement('script'); schema.id = 'site-schema'; schema.type = 'application/ld+json'; document.head.appendChild(schema) }
  schema.textContent = JSON.stringify(structuredData(page))
}
